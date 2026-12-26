import { useState } from "react";
import Container from "../components/layout/container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const isAdmin = user.role === "admin";
  const needsPicture = !isAdmin && !user.avatar_url;

  async function run(action, message) {
    setError("");
    setNotice("");
    try {
      const data = await action();
      setUser(data.user);
      setNotice(message);
      setFile(null);
    } catch (e) {
      setError(e.message);
    }
  }

  function uploadPicture() {
    if (!file) return setError("Choose an image first");
    const form = new FormData();
    form.append("avatar", file);
    return run(() => api.upload("/profile/avatar", form), "Profile picture saved.");
  }

  return (
    <Container className="grid gap-8 py-10 lg:grid-cols-[22rem_1fr] lg:py-14">
      <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
        <Avatar user={user} className="h-40 w-40 text-5xl" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
          <p className="text-slate-600">{user.email}</p>
          <p className="mt-1 text-sm font-semibold capitalize text-brand-700">{user.role}</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {needsPicture && (
          <Alert>Please add a profile picture to continue. It is required for user accounts.</Alert>
        )}
        <Alert>{error}</Alert>
        <Alert type="success">{notice}</Alert>

        <Card>
          <h2 className="text-xl font-bold text-slate-900">Profile picture</h2>
          <p className="mt-1 text-sm text-slate-600">
            JPG, PNG or WebP, up to 2 MB. {isAdmin ? "Optional for admins." : "Required for users."}
          </p>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setFile(e.target.files[0] ?? null)}
            className="mt-4 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-100 file:px-4 file:py-2.5 file:font-semibold file:text-brand-700"
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={uploadPicture}>Upload picture</Button>
            {isAdmin && user.avatar_url && (
              <Button variant="danger" onClick={() => run(() => api.delete("/profile/avatar"), "Profile picture removed.")}>
                Remove picture
              </Button>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-slate-900">Your details</h2>
          <div className="mt-4 max-w-md">
            <Input id="name" label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <Button className="mt-4" onClick={() => run(() => api.patch("/profile", { name }), "Name updated.")}>
            Save name
          </Button>
        </Card>
      </div>
    </Container>
  );
}
