"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import ProtectionPage from "@/components/ProtectionPage";

interface Product {
    objectId: string;
    name: string;
    image: string;
    description: string;
    price: number;
    stock: number;
}

interface User {
    role: string;
}

export default function Page() {
    const [user, setUser] = useState<User | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        price: 0,
        stock: 0,
        image: "",
    });

    // ✅ Ambil user dari localStorage hanya di client
    useEffect(() => {
        const local = localStorage.getItem("user");
        if (local) {
            setUser(JSON.parse(local));
        }
    }, []);

    async function getProducts() {
        try {
            const response = await api.get("/data/products");
            setProducts(response.data);
        } catch (error) {
            console.error("Error get products:", error);
        }
    }

    useEffect(() => {
        getProducts();
    }, []);

    async function handleDelete(id: string) {
        if (confirm("Are you sure want to delete this product?")) {
            await api.delete(`/data/products/${id}`);
            setProducts(products.filter((item) => item.objectId !== id));
        }
    }

    function handleEdit(product: Product) {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            price: product.price,
            stock: product.stock,
            image: product.image,
        });
    }

    async function handleUpdate(e: React.FormEvent) {
        e.preventDefault();
        if (!editingProduct) return;

        const response = await api.put(`/data/products/${editingProduct.objectId}`, formData);

        if (response.data) {
            const updated = response.data;
            setProducts(
                products.map((item) => (item.objectId === updated.objectId ? updated : item))
            );
            setEditingProduct(null);
            setFormData({ name: "", price: 0, stock: 0, image: "" });
        }
    }

    // ⏳ Tunggu sampai user dari localStorage berhasil dimuat
    if (!user) return <div className="p-10 text-center">Loading...</div>;

    return (
        <ProtectionPage role={user.role}>
            <div className="p-10 w-screen min-h-screen bg-gray-50">
                <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
                    Admin Dashboard
                </h2>

                {/* Form Update */}
                {editingProduct && (
                    <form
                        onSubmit={handleUpdate}
                        className="bg-white p-6 rounded-xl shadow mb-6 max-w-md mx-auto"
                    >
                        <h3 className="text-lg font-semibold mb-4 text-center">Edit Product</h3>
                        <input
                            type="text"
                            placeholder="Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="border p-2 w-full rounded mb-3"
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                            className="border p-2 w-full rounded mb-3"
                        />
                        <input
                            type="number"
                            placeholder="Stock"
                            value={formData.stock}
                            onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                            className="border p-2 w-full rounded mb-3"
                        />
                        <input
                            type="text"
                            placeholder="Image URL"
                            value={formData.image}
                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            className="border p-2 w-full rounded mb-3"
                        />
                        <div className="flex justify-between">
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                                Update
                            </button>
                            <button
                                type="button"
                                onClick={() => setEditingProduct(null)}
                                className="bg-gray-300 px-4 py-2 rounded"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                {/* Tabel Produk */}
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200 shadow">
                        <thead>
                            <tr className="bg-blue-600 text-white text-left">
                                <th className="py-2 px-4">ID</th>
                                <th className="py-2 px-4">Name</th>
                                <th className="py-2 px-4">Price</th>
                                <th className="py-2 px-4">Stock</th>
                                <th className="py-2 px-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.objectId} className="border-b hover:bg-gray-50">
                                    <td className="py-2 px-4">{product.objectId}</td>
                                    <td className="py-2 px-4">{product.name}</td>
                                    <td className="py-2 px-4">Rp {product.price.toLocaleString()}</td>
                                    <td className="py-2 px-4">{product.stock}</td>
                                    <td className="py-2 px-4 text-center">
                                        <button
                                            onClick={() => handleEdit(product)}
                                            className="bg-yellow-400 text-white px-3 py-1 rounded mr-2"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.objectId)}
                                            className="bg-red-500 text-white px-3 py-1 rounded"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ProtectionPage>
    );
}
