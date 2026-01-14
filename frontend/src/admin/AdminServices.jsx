import React, { useState, useEffect } from "react";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newService, setNewService] = useState({ title: "", subtitle: "", details: "", img: "", duration: "", price: "", benefits: "" });
  const [editingId, setEditingId] = useState(null);
  const [editingService, setEditingService] = useState({});

  // Fetch services
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/api/services");
      if (!response.ok) throw new Error("Failed to fetch services");
      const data = await response.json();
      setServices(data);
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Error fetching services:", err);
    } finally {
      setLoading(false);
    }
  };

  // Add new service
  const handleAdd = async () => {
    if (!newService.title || !newService.price) return;

    try {
      const response = await fetch("http://localhost:3000/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newService,
          price: parseFloat(newService.price),
          benefits: newService.benefits.split(",").map(b => b.trim()),
          active: true,
        }),
      });

      if (!response.ok) throw new Error("Failed to add service");
      const savedService = await response.json();
      setServices([...services, savedService]);
      setNewService({ title: "", subtitle: "", details: "", img: "", duration: "", price: "", benefits: "" });
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Error adding service:", err);
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;

    try {
      const response = await fetch(`http://localhost:3000/api/services/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete service");
      setServices(services.filter((s) => s._id !== id));
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Error deleting service:", err);
    }
  };

  // Toggle Active
  const toggleActive = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/services/${id}/toggle`, {
        method: "PATCH",
      });

      if (!response.ok) throw new Error("Failed to toggle service");
      const updatedService = await response.json();
      setServices(services.map((s) => (s._id === id ? updatedService : s)));
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Error toggling service:", err);
    }
  };

  // Start editing
  const startEditing = (service) => {
    setEditingId(service._id);
    setEditingService({ ...service, benefits: Array.isArray(service.benefits) ? service.benefits.join(", ") : service.benefits || "" });
  };

  // Save editing
  const saveEdit = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/services/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editingService,
          price: parseFloat(editingService.price),
          benefits: editingService.benefits.split(",").map((b) => b.trim()),
        }),
      });

      if (!response.ok) throw new Error("Failed to update service");
      const updatedService = await response.json();
      setServices(services.map((s) => (s._id === id ? updatedService : s)));
      setEditingId(null);
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Error updating service:", err);
    }
  };

  const cancelEdit = () => setEditingId(null);

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading services...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Manage Services</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Add Service */}
      <div className="mb-6 flex flex-wrap gap-3 items-center bg-white p-4 rounded-lg border">
        <input type="text" placeholder="Title" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} className="border px-3 py-2 rounded" />
        <input type="text" placeholder="Subtitle" value={newService.subtitle} onChange={(e) => setNewService({ ...newService, subtitle: e.target.value })} className="border px-3 py-2 rounded w-64" />
        <input type="text" placeholder="Details" value={newService.details} onChange={(e) => setNewService({ ...newService, details: e.target.value })} className="border px-3 py-2 rounded w-80" />
        <input type="text" placeholder="Image URL" value={newService.img} onChange={(e) => setNewService({ ...newService, img: e.target.value })} className="border px-3 py-2 rounded w-48" />
        <input type="text" placeholder="Duration" value={newService.duration} onChange={(e) => setNewService({ ...newService, duration: e.target.value })} className="border px-3 py-2 rounded w-32" />
        <input type="number" placeholder="Price" value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} className="border px-3 py-2 rounded w-24" />
        <input type="text" placeholder="Benefits (comma separated)" value={newService.benefits} onChange={(e) => setNewService({ ...newService, benefits: e.target.value })} className="border px-3 py-2 rounded w-69" />
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-1 hover:bg-green-700"><Plus size={16}/> Add</button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input type="text" placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} className="border px-3 py-2 rounded w-64" />
      </div>

      {/* Services Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Image</th>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Subtitle</th>
              <th className="px-4 py-2 text-left">Details</th>
              <th className="px-4 py-2 text-left">Duration</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Benefits</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredServices.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-6 text-gray-500">No services found</td>
              </tr>
            ) : (
              filteredServices.map((s) => (
                <tr key={s._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.img} onChange={(e)=>setEditingService({...editingService,img:e.target.value})} className="border px-2 py-1 rounded w-24"/>:<img src={s.img||"https://via.placeholder.com/80"} alt={s.title} className="w-16 h-16 object-cover rounded"/>}</td>
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.title} onChange={(e)=>setEditingService({...editingService,title:e.target.value})} className="border px-2 py-1 rounded"/>:s.title}</td>
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.subtitle} onChange={(e)=>setEditingService({...editingService,subtitle:e.target.value})} className="border px-2 py-1 rounded w-48"/>:<span className="text-sm">{s.subtitle?.substring(0, 30)}...</span>}</td>
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.details} onChange={(e)=>setEditingService({...editingService,details:e.target.value})} className="border px-2 py-1 rounded w-48"/>:<span className="text-sm">{s.details?.substring(0, 30)}...</span>}</td>
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.duration} onChange={(e)=>setEditingService({...editingService,duration:e.target.value})} className="border px-2 py-1 rounded w-24"/>:s.duration}</td>
                  <td className="px-4 py-2">${editingId===s._id?<input type="number" value={editingService.price} onChange={(e)=>setEditingService({...editingService,price:e.target.value})} className="border px-2 py-1 rounded w-20"/>:s.price?.toFixed(2)}</td>
                  <td className="px-4 py-2">{editingId===s._id?<input value={editingService.benefits} onChange={(e)=>setEditingService({...editingService,benefits:e.target.value})} className="border px-2 py-1 rounded w-48"/>:<span className="text-sm">{Array.isArray(s.benefits) ? s.benefits.join(", ") : s.benefits}</span>}</td>
                  <td className="px-4 py-2">
                    <button onClick={()=>toggleActive(s._id)} className={`px-2 py-1 rounded text-white text-sm ${s.active?"bg-green-500":"bg-gray-500"}`}>{s.active?"Active":"Inactive"}</button>
                  </td>
                  <td className="px-4 py-2 flex gap-2 justify-center">
                    {editingId===s._id?
                      <>
                        <button onClick={()=>saveEdit(s._id)} className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-1 hover:bg-blue-700"><Check size={16}/> Save</button>
                        <button onClick={cancelEdit} className="bg-gray-500 text-white px-3 py-1 rounded flex items-center gap-1 hover:bg-gray-600"><X size={16}/> Cancel</button>
                      </>
                      :
                      <>
                        <button onClick={()=>startEditing(s)} className="bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1 hover:bg-yellow-600"><Pencil size={16}/> Edit</button>
                        <button onClick={()=>handleDelete(s._id)} className="bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1 hover:bg-red-700"><Trash2 size={16}/> Delete</button>
                      </>
                    }
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminServices;
