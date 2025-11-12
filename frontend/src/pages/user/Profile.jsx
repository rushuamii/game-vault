import { useState, useRef, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Save,
  X,
  Camera,
} from "lucide-react";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { toast } from "react-hot-toast";
import useAuthStore from "../../store/authStore";
import api from "../../services/api";

const Profile = () => {
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: "+1 234 567 8900",
    address: "123 Gaming Street, Los Angeles, CA 90001",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(user?.avatar || null);
  const fileInputRef = useRef(null);

  // Fetch latest profile from server on mount to ensure we have the user's name/email/avatar
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/users/me");
        if (res?.success) {
          updateUser(res.user);
          setFormData((f) => ({
            ...f,
            name: res.user.name || "",
            email: res.user.email || "",
          }));
          setPreview(res.user.avatar || null);
        }
      } catch (err) {
        // ignore - user may not be logged in
      }
    };
    loadProfile();
  }, []);

  const handleSave = () => {
    updateUser({ ...user, name: formData.name, email: formData.email });
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const onSelectFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setSelectedFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUploadAvatar = async () => {
    if (!selectedFile) return toast.error("Please select an image first");
    try {
      const fd = new FormData();
      fd.append("avatar", selectedFile);
      const res = await api.put("/users/avatar", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.success) {
        updateUser(res.user);
        toast.success("Avatar updated");
        setSelectedFile(null);
      } else {
        toast.error(res.message || "Upload failed");
      }
    } catch (err) {
      toast.error(err.message || "Upload failed");
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name ?? "",
      email: user?.email ?? "",
      phone: "+1 234 567 8900",
      address: "123 Gaming Street, Los Angeles, CA 90001",
    });
    setIsEditing(false);
  };

  // Mock stats
  const stats = [
    { label: "Total Orders", value: "12", color: "text-purple-400" },
    { label: "Active Quotations", value: "3", color: "text-cyan-400" },
    { label: "Total Spent", value: "$1,250", color: "text-green-400" },
    { label: "Member Since", value: "2024", color: "text-amber-400" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 py-8 px-4">
      <div className="container mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">My Profile</h1>
          <p className="text-slate-400 mt-1">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-purple-500 to-cyan-500" />

          {/* Profile Info */}
          <div className="p-6 -mt-16">
            <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-xl overflow-hidden bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white text-4xl font-bold border-4 border-slate-800">
                  {preview ? (
                    <img
                      src={preview}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>
                      {formData.name?.charAt(0) || user?.name?.charAt(0) || "U"}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-slate-800/70 p-2 rounded-lg text-white"
                  title="Change avatar"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onSelectFile}
                />
              </div>
              {selectedFile && (
                <div className="mt-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleUploadAvatar}
                  >
                    Upload Avatar
                  </Button>
                </div>
              )}

              {/* Name & Actions */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white">
                  {formData.name || user?.name || "User"}
                </h2>
                <p className="text-slate-400">
                  {formData.email || user?.email || ""}
                </p>
                <div className="mt-4">
                  {!isEditing ? (
                    <Button
                      variant="primary"
                      icon={Edit2}
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex space-x-3">
                      <Button
                        variant="success"
                        icon={Save}
                        onClick={handleSave}
                      >
                        Save Changes
                      </Button>
                      <Button
                        variant="secondary"
                        icon={X}
                        onClick={handleCancel}
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center"
            >
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Profile Details */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              icon={User}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              disabled={!isEditing}
            />
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              disabled={!isEditing}
            />
            <Input
              label="Phone Number"
              icon={Phone}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              disabled={!isEditing}
            />
            <Input
              label="Address"
              icon={MapPin}
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              disabled={!isEditing}
            />
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">
            Account Settings
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Change Password</p>
                <p className="text-slate-400 text-sm">
                  Update your account password
                </p>
              </div>
              <Button variant="secondary" size="sm">
                Change
              </Button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Email Notifications</p>
                <p className="text-slate-400 text-sm">
                  Receive updates about your orders
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-white font-medium">Delete Account</p>
                <p className="text-slate-400 text-sm">
                  Permanently delete your account
                </p>
              </div>
              <Button variant="danger" size="sm">
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
