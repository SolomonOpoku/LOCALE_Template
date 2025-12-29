import { useState } from "react";
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Users, 
  UserCircle, 
  CreditCard, 
  History, 
  TrendingUp, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  MoreVertical,
  DollarSign,
  ArrowUpRight
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { MOCK_IMAGES } from "@/lib/mock-data";

const STATS = [
  { label: "Total Revenue", value: "$12,450", change: "+12.5%", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
  { label: "Platform Earnings", value: "$3,112", change: "+8.2%", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
  { label: "Active Photographers", value: "1,240", change: "+48", icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
  { label: "Pending Review", value: "24", change: "-5", icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-100" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h1 className="text-2xl font-display text-primary">AdminPanel</h1>
        </div>
        <nav className="px-4 space-y-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")} 
          />
          <SidebarItem 
            icon={ImageIcon} 
            label="Content Review" 
            active={activeTab === "review"} 
            onClick={() => setActiveTab("review")} 
            badge="24"
          />
          <SidebarItem icon={Users} label="Photographers" active={activeTab === "photographers"} onClick={() => setActiveTab("photographers")} />
          <SidebarItem icon={UserCircle} label="Buyers" active={activeTab === "buyers"} onClick={() => setActiveTab("buyers")} />
          <SidebarItem icon={CreditCard} label="Transactions" active={activeTab === "transactions"} onClick={() => setActiveTab("transactions")} />
          <SidebarItem icon={History} label="Payouts" active={activeTab === "payouts"} onClick={() => setActiveTab("payouts")} />
          
          <div className="pt-8 pb-2 px-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Business</p>
          </div>
          <SidebarItem icon={TrendingUp} label="Revenue" />
          <SidebarItem icon={Settings} label="Settings" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {activeTab === "dashboard" ? "Business Snapshot" : "Content Moderation"}
            </h2>
            <p className="text-gray-500">Welcome back, Administrator.</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">Download Report</Button>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-md">
              AD
            </div>
          </div>
        </header>

        {activeTab === "dashboard" ? (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {STATS.map((stat) => (
                <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <Badge variant="secondary" className="bg-green-50 text-green-700 border-none font-medium">
                        {stat.change}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Transactions Table */}
              <Card className="lg:col-span-2 border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead>Buyer</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Platform Fee</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">Company {i}</TableCell>
                          <TableCell>$150.00</TableCell>
                          <TableCell className="text-primary font-medium">$37.50</TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Completed</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Sidebar Cards */}
              <div className="space-y-6">
                <Card className="border-none shadow-sm bg-primary text-white">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">Commission Rate</h3>
                    <p className="text-blue-100 text-sm mb-4">Current platform default is 25% for all standard sales.</p>
                    <Button variant="secondary" className="w-full bg-white text-primary hover:bg-blue-50">
                      Update Rates
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Pending Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {MOCK_IMAGES.slice(0, 3).map((img) => (
                        <div key={img.id} className="flex items-center gap-3">
                          <img src={img.url} className="w-12 h-12 rounded object-cover" alt="" />
                          <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">{img.title}</p>
                            <p className="text-xs text-gray-500">by {img.author}</p>
                          </div>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_IMAGES.map((img) => (
              <motion.div 
                layout
                key={img.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
              >
                <div className="relative aspect-video">
                  <img src={img.url} className="w-full h-full object-cover" alt="" />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-orange-500 border-none">Pending Review</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 truncate">{img.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">by {img.author}</p>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2">
                      <CheckCircle className="w-4 h-4" /> Approve
                    </Button>
                    <Button variant="outline" className="flex-1 text-red-600 hover:bg-red-50 border-red-100 gap-2">
                      <XCircle className="w-4 h-4" /> Reject
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, badge }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
        active 
          ? "bg-blue-50 text-primary shadow-sm" 
          : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 transition-colors ${active ? "text-primary" : "text-gray-400 group-hover:text-gray-900"}`} />
        <span className="font-medium text-sm">{label}</span>
      </div>
      {badge && (
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">
          {badge}
        </span>
      )}
    </button>
  );
}
