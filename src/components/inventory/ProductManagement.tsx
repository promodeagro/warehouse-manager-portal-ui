import { useState } from "react";
import { Package, Plus, Edit, Trash2, Search, Filter, Upload, Eye, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export function ProductManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const { toast } = useToast();

  const [products, setProducts] = useState([
    {
      id: "PRD-001",
      name: "Fresh Tomatoes",
      category: "Vegetables",
      price: 45,
      unit: "kg",
      stock: 450,
      minStock: 50,
      maxStock: 1000,
      status: "active",
      quality: "excellent",
      supplier: "Green Farm Co.",
      description: "Fresh, locally sourced tomatoes",
      image: "/api/placeholder/100/100",
      lastUpdated: "2024-01-15",
      onB2C: true
    },
    {
      id: "PRD-002",
      name: "Organic Spinach",
      category: "Leafy Greens",
      price: 35,
      unit: "bunch",
      stock: 23,
      minStock: 20,
      maxStock: 200,
      status: "low-stock",
      quality: "very-good",
      supplier: "Organic Valley",
      description: "Pesticide-free organic spinach",
      image: "/api/placeholder/100/100",
      lastUpdated: "2024-01-14",
      onB2C: true
    },
    {
      id: "PRD-003",
      name: "Red Onions",
      category: "Vegetables",
      price: 30,
      unit: "kg",
      stock: 0,
      minStock: 100,
      maxStock: 800,  
      status: "out-of-stock",
      quality: "good",
      supplier: "Local Co-op",
      description: "Premium quality red onions",
      image: "/api/placeholder/100/100",
      lastUpdated: "2024-01-13",
      onB2C: false
    },
    {
      id: "PRD-004",
      name: "Fresh Bananas",
      category: "Fruits",
      price: 60,
      unit: "dozen",
      stock: 234,
      minStock: 50,
      maxStock: 500,
      status: "active",
      quality: "excellent",
      supplier: "South India Fruits",
      description: "Sweet, ripe bananas from South India",
      image: "/api/placeholder/100/100",
      lastUpdated: "2024-01-15",
      onB2C: true
    },
    {
      id: "PRD-005",
      name: "Coriander Leaves",
      category: "Herbs",
      price: 15,
      unit: "bunch",
      stock: 89,
      minStock: 30,
      maxStock: 150,
      status: "active",
      quality: "very-good",
      supplier: "Herb Gardens",
      description: "Fresh aromatic coriander leaves",
      image: "/api/placeholder/100/100",
      lastUpdated: "2024-01-14",
      onB2C: true
    }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    unit: "",
    stock: "",
    minStock: "",
    maxStock: "",
    supplier: "",
    description: "",
    onB2C: true
  });

  const categories = ["Vegetables", "Fruits", "Leafy Greens", "Herbs", "Seasonal"];
  const units = ["kg", "bunch", "piece", "dozen", "gram", "liter"];

  const getStatusColor = (status: string) => {
    const colors = {
      "active": "bg-green-500/10 text-green-500",
      "low-stock": "bg-yellow-500/10 text-yellow-500",
      "out-of-stock": "bg-red-500/10 text-red-500",
      "discontinued": "bg-gray-500/10 text-gray-500"
    };
    return colors[status as keyof typeof colors];
  };

  const getQualityColor = (quality: string) => {
    const colors = {
      "excellent": "bg-green-500/10 text-green-500",
      "very-good": "bg-green-400/10 text-green-400", 
      "good": "bg-yellow-500/10 text-yellow-500",
      "fair": "bg-orange-500/10 text-orange-500",
      "poor": "bg-red-500/10 text-red-500"
    };
    return colors[quality as keyof typeof colors];
  };

  const handleAddProduct = () => {
    const product = {
      id: `PRD-${String(products.length + 1).padStart(3, '0')}`,
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      minStock: parseInt(newProduct.minStock),
      maxStock: parseInt(newProduct.maxStock),
      status: parseInt(newProduct.stock) === 0 ? "out-of-stock" : 
              parseInt(newProduct.stock) <= parseInt(newProduct.minStock) ? "low-stock" : "active",
      quality: "good",
      image: "/api/placeholder/100/100",
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    setProducts([...products, product]);
    setNewProduct({
      name: "", category: "", price: "", unit: "", stock: "", 
      minStock: "", maxStock: "", supplier: "", description: "", onB2C: true
    });
    setIsAddDialogOpen(false);
    
    toast({
      title: "Product Added Successfully",
      description: `${product.name} has been added to inventory and ${product.onB2C ? 'is live on B2C portal' : 'is not published to B2C portal'}.`,
    });
  };

  const handleUpdateProduct = (productId: string, updates: any) => {
    setProducts(products.map(product => 
      product.id === productId 
        ? { 
            ...product, 
            ...updates, 
            lastUpdated: new Date().toISOString().split('T')[0],
            status: updates.stock === 0 ? "out-of-stock" : 
                   updates.stock <= product.minStock ? "low-stock" : "active"
          }
        : product
    ));
    
    toast({
      title: "Product Updated",
      description: "Changes have been synced to B2C portal.",
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(product => product.id !== productId));
    toast({
      title: "Product Deleted",
      description: "Product has been removed from inventory and B2C portal.",
    });
  };

  const toggleB2CStatus = (productId: string, currentStatus: boolean) => {
    handleUpdateProduct(productId, { onB2C: !currentStatus });
    toast({
      title: currentStatus ? "Product Hidden from B2C" : "Product Published to B2C",
      description: currentStatus ? 
        "Product is no longer visible to customers." : 
        "Product is now live on customer portal.",
    });
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Product Management Header */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Product Management
              </CardTitle>
              <CardDescription>
                Manage inventory products that sync live to B2C portal
              </CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                  <DialogDescription>
                    Add a new product to inventory. It will be synced to B2C portal if enabled.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Product Name *</Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        placeholder="Enter product name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price *</Label>
                      <Input
                        id="price"
                        type="number"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unit *</Label>
                      <Select value={newProduct.unit} onValueChange={(value) => setNewProduct({...newProduct, unit: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                        <SelectContent>
                          {units.map((unit) => (
                            <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supplier">Supplier</Label>
                      <Input
                        id="supplier"
                        value={newProduct.supplier}
                        onChange={(e) => setNewProduct({...newProduct, supplier: e.target.value})}
                        placeholder="Supplier name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="stock">Current Stock *</Label>
                      <Input
                        id="stock"
                        type="number"
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="minStock">Min Stock Level</Label>
                      <Input
                        id="minStock"
                        type="number"
                        value={newProduct.minStock}
                        onChange={(e) => setNewProduct({...newProduct, minStock: e.target.value})}
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxStock">Max Stock Level</Label>
                      <Input
                        id="maxStock"
                        type="number"
                        value={newProduct.maxStock}
                        onChange={(e) => setNewProduct({...newProduct, maxStock: e.target.value})}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="Product description for customers"
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="b2c"
                      checked={newProduct.onB2C}
                      onCheckedChange={(checked) => setNewProduct({...newProduct, onB2C: checked})}
                    />
                    <Label htmlFor="b2c">Publish to B2C Portal</Label>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddProduct} className="bg-gradient-primary hover:bg-gradient-primary/90">
                      Add Product
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Products Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-md transition-all">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-lg flex items-center justify-center">
                        <Package className="h-8 w-8 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {product.id}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Switch
                        checked={product.onB2C}
                        onCheckedChange={() => toggleB2CStatus(product.id, product.onB2C)}
                      />
                      <span className="text-xs text-muted-foreground">B2C</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                      <span className="text-sm text-muted-foreground">/{product.unit}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(product.status)}>
                        {product.status.replace('-', ' ')}
                      </Badge>
                      <Badge className={getQualityColor(product.quality)}>
                        {product.quality}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Stock:</span>
                        <span className={`font-bold ml-1 ${
                          product.stock === 0 ? 'text-red-500' :
                          product.stock <= product.minStock ? 'text-yellow-500' : 'text-green-500'
                        }`}>
                          {product.stock} {product.unit}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Min:</span>
                        <span className="font-medium ml-1">{product.minStock}</span>
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      <span>Supplier: {product.supplier}</span>
                      <br />
                      <span>Updated: {product.lastUpdated}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-destructive hover:text-destructive/80"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{products.length}</p>
                <p className="text-sm text-muted-foreground">Total Products</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-500">
                  {products.filter(p => p.onB2C).length}
                </p>
                <p className="text-sm text-muted-foreground">Live on B2C</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold text-yellow-500">
                  {products.filter(p => p.status === 'low-stock').length}
                </p>
                <p className="text-sm text-muted-foreground">Low Stock</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-2xl font-bold text-red-500">
                  {products.filter(p => p.status === 'out-of-stock').length}
                </p>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}