import { useState } from "react";
import { Plus, Edit, Trash2, Tag, Package } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface ProductCategory {
  id: string;
  name: string;
  description: string;
  productCount: number;
  color: string;
  isActive: boolean;
}

export const ProductCategoryManagement = () => {
  const { toast } = useToast();
  const [categories, setCategories] = useState<ProductCategory[]>([
    { id: "1", name: "Leafy Greens", description: "Fresh leafy vegetables", productCount: 12, color: "green", isActive: true },
    { id: "2", name: "Root Vegetables", description: "Underground grown vegetables", productCount: 8, color: "orange", isActive: true },
    { id: "3", name: "Fruits", description: "Fresh seasonal fruits", productCount: 15, color: "red", isActive: true },
    { id: "4", name: "Herbs & Spices", description: "Aromatic herbs and spices", productCount: 6, color: "purple", isActive: true },
    { id: "5", name: "Grains & Pulses", description: "Dried grains and legumes", productCount: 10, color: "yellow", isActive: true },
  ]);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "", color: "green" });

  const colorOptions = [
    { value: "green", label: "Green", class: "bg-green-500" },
    { value: "orange", label: "Orange", class: "bg-orange-500" },
    { value: "red", label: "Red", class: "bg-red-500" },
    { value: "purple", label: "Purple", class: "bg-purple-500" },
    { value: "blue", label: "Blue", class: "bg-blue-500" },
    { value: "yellow", label: "Yellow", class: "bg-yellow-500" },
  ];

  const handleCreateCategory = () => {
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Category name is required",
        variant: "destructive",
      });
      return;
    }

    const newCategory: ProductCategory = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      productCount: 0,
      color: formData.color,
      isActive: true,
    };

    setCategories([...categories, newCategory]);
    setFormData({ name: "", description: "", color: "green" });
    setIsCreateOpen(false);
    
    toast({
      title: "Success",
      description: "Product category created successfully",
    });
  };

  const handleEditCategory = (category: ProductCategory) => {
    setEditingCategory(category);
    setFormData({ 
      name: category.name, 
      description: category.description, 
      color: category.color 
    });
  };

  const handleUpdateCategory = () => {
    if (!editingCategory || !formData.name.trim()) return;

    setCategories(categories.map(cat => 
      cat.id === editingCategory.id 
        ? { ...cat, name: formData.name, description: formData.description, color: formData.color }
        : cat
    ));

    setEditingCategory(null);
    setFormData({ name: "", description: "", color: "green" });
    
    toast({
      title: "Success", 
      description: "Category updated successfully",
    });
  };

  const handleDeleteCategory = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    if (category && category.productCount > 0) {
      toast({
        title: "Cannot Delete",
        description: "Category contains products. Move products first.",
        variant: "destructive",
      });
      return;
    }

    setCategories(categories.filter(cat => cat.id !== categoryId));
    toast({
      title: "Success",
      description: "Category deleted successfully",
    });
  };

  const toggleCategoryStatus = (categoryId: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? { ...cat, isActive: !cat.isActive } : cat
    ));
  };

  const getCategoryColorClass = (color: string) => {
    const colorMap = {
      green: "bg-green-500/10 text-green-500 border-green-200",
      orange: "bg-orange-500/10 text-orange-500 border-orange-200", 
      red: "bg-red-500/10 text-red-500 border-red-200",
      purple: "bg-purple-500/10 text-purple-500 border-purple-200",
      blue: "bg-blue-500/10 text-blue-500 border-blue-200",
      yellow: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
    };
    return colorMap[color as keyof typeof colorMap] || "bg-primary/10 text-primary border-primary/20";
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-primary" />
                Product Categories
              </CardTitle>
              <CardDescription>
                Manage product categories and organize your inventory
              </CardDescription>
            </div>
            
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Category</DialogTitle>
                  <DialogDescription>
                    Add a new product category to organize your inventory
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category Name</label>
                    <Input
                      placeholder="Enter category name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Input
                      placeholder="Enter category description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Color</label>
                    <div className="flex gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setFormData({ ...formData, color: color.value })}
                          className={`w-8 h-8 rounded-full ${color.class} ${
                            formData.color === color.value ? 'ring-2 ring-primary ring-offset-2' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleCreateCategory} className="flex-1">
                      Create Category
                    </Button>
                    <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-${category.color}-500`} />
                      <h3 className="font-semibold">{category.name}</h3>
                    </div>
                    <Badge 
                      variant={category.isActive ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {category.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={getCategoryColorClass(category.color)}>
                      <Package className="h-3 w-3 mr-1" />
                      {category.productCount} products
                    </Badge>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEditCategory(category)}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toggleCategoryStatus(category.id)}
                    >
                      {category.isActive ? "Deactivate" : "Activate"}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDeleteCategory(category.id)}
                      disabled={category.productCount > 0}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Category Dialog */}
      <Dialog open={!!editingCategory} onOpenChange={(open) => !open && setEditingCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Update category information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category Name</label>
              <Input
                placeholder="Enter category name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Input
                placeholder="Enter category description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Color</label>
              <div className="flex gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setFormData({ ...formData, color: color.value })}
                    className={`w-8 h-8 rounded-full ${color.class} ${
                      formData.color === color.value ? 'ring-2 ring-primary ring-offset-2' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleUpdateCategory} className="flex-1">
                Update Category
              </Button>
              <Button variant="outline" onClick={() => setEditingCategory(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};