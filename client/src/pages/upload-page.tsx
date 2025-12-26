import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const uploadSchema = z.object({
  title: z.string().min(3, "Title is too short"),
  description: z.string().min(10, "Description needs to be longer"),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Price must be a valid number"),
  category: z.string().min(1, "Category is required"),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export default function UploadPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      category: "",
    },
  });

  // Redirect if not logged in or not seller
  if (!user || user.type !== "seller") {
    // In a real app we'd redirect or show error, for mockup we'll just show a message or let it slide if user state isn't perfect yet
    // return <div className="p-8 text-center">You must be a seller to access this page.</div>;
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  const onSubmit = (data: UploadFormValues) => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please upload an image to publish.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: "Your image has been uploaded and is pending review.",
    });

    // Simulate delay then redirect
    setTimeout(() => {
      setLocation("/");
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload New Image</h1>
        <p className="text-gray-600">Share your latest work with the world.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8 space-y-8">
          
          {/* File Upload Area */}
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">Image File</Label>
            <div
              className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                dragActive ? "border-primary bg-blue-50" : "border-gray-300 hover:border-primary/50"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {preview ? (
                <div className="relative inline-block">
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-64 rounded-lg shadow-md"
                  />
                  <button
                    type="button"
                    onClick={removeFile}
                    className="absolute -top-3 -right-3 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors shadow-sm"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="py-8">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <Upload className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-medium text-gray-900 mb-1">
                    Drag and drop your image here
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    JPG, PNG or GIF up to 10MB
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("file-upload")?.click()}
                  >
                    Select File
                  </Button>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Details Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="title">Title</Label>
              <Input
                {...form.register("title")}
                placeholder="e.g. Sunset in the Alps"
                className="mt-1"
              />
              {form.formState.errors.title && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.title.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                {...form.register("description")}
                placeholder="Tell the story behind this photo..."
                className="mt-1 min-h-[100px]"
              />
              {form.formState.errors.description && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.description.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="price">Price ($)</Label>
              <Input
                {...form.register("price")}
                type="number"
                placeholder="25.00"
                className="mt-1"
              />
              {form.formState.errors.price && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.price.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                 {...form.register("category")}
                 placeholder="e.g. Nature, Urban, Portrait"
                 className="mt-1"
              />
              {form.formState.errors.category && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.category.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-6 border-t border-gray-100">
            <Button
              type="submit"
              size="lg"
              className="bg-primary text-white hover:bg-blue-600 min-w-[150px]"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Publishing..." : "Publish Image"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
