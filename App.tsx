
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Sprout, 
  Truck, 
  Users, 
  ArrowRight, 
  Upload, 
  CheckCircle, 
  Leaf, 
  Search, 
  MapPin, 
  Box, 
  Star,
  History,
  AlertCircle,
  FileText,
  Phone,
  Mail,
  Calendar,
  Clock,
  ThumbsUp,
  LogOut,
  User,
  Lock,
  Store,
  Wallet,
  Scan,
  XCircle,
  Cpu
} from 'lucide-react';
import { UserRole, Product, UserSession, BlockData, UserAccount } from './types';
import { initialProducts, createGenesisBlock, createNextBlock } from './services/blockchainService';
import { verifyCertificate, fileToBase64 } from './services/geminiService';
import { QRCodeDisplay } from './components/QRCodeDisplay';

// --- Constants ---
const GREEN_TOKEN_REWARD = 10;

// --- Sub-Components ---

// 1. Landing / Home Screen
const Home = ({ onNavigate }: { onNavigate: (role: UserRole) => void }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center">
      <nav className="w-full p-6 flex justify-between items-center max-w-7xl">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-green-500" />
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
            FoodTrace
          </h1>
        </div>
        <div className="hidden md:flex gap-6 text-slate-300 text-sm">
          <span>Transparency</span>
          <span>Security</span>
          <span>Ecosystem</span>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl px-4 flex flex-col items-center text-center mt-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="text-green-400">Trust</span> what you eat.
        </h2>
        <p className="text-slate-400 max-w-2xl mb-12 text-lg">
          Track your food from farm to table with blockchain-powered transparency. 
          Connect producers, distributors, and consumers in a secure, verified ecosystem.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-16">
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-green-500/50 transition-colors">
            <div className="flex justify-center mb-4">
              <Sprout className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Farm to Table</h3>
            <p className="text-slate-400 text-sm">Complete traceability from harvest to consumption.</p>
          </div>
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-center mb-4">
              <ShieldCheck className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Blockchain Security</h3>
            <p className="text-slate-400 text-sm">Immutable records ensure data integrity and trust.</p>
          </div>
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
            <div className="flex justify-center mb-4">
              <Users className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Connected Network</h3>
            <p className="text-slate-400 text-sm">Real-time updates between all stakeholders.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-8">Choose Your Portal</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
          {/* Producer Card */}
          <button 
            onClick={() => onNavigate(UserRole.PRODUCER)}
            className="group bg-green-600 hover:bg-green-500 text-white p-8 rounded-2xl transition-all shadow-lg hover:shadow-green-500/20 flex flex-col items-center"
          >
            <div className="mb-4 transform group-hover:scale-110 transition-transform">
               <Sprout className="w-14 h-14" />
            </div>
            <h3 className="text-xl font-bold mb-2">Producer Portal</h3>
            <p className="text-green-100 text-sm mb-6 h-10">Record harvests, manage inventory, and generate secure product identities.</p>
            <span className="flex items-center gap-2 font-semibold bg-white/20 px-4 py-2 rounded-full text-sm">
              Enter Portal <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* Distributor Card */}
          <button 
            onClick={() => onNavigate(UserRole.DISTRIBUTOR)}
            className="group bg-purple-600 hover:bg-purple-500 text-white p-8 rounded-2xl transition-all shadow-lg hover:shadow-purple-500/20 flex flex-col items-center"
          >
            <div className="mb-4 transform group-hover:scale-110 transition-transform">
               <Truck className="w-14 h-14" />
            </div>
            <h3 className="text-xl font-bold mb-2">Distributor Portal</h3>
            <p className="text-purple-100 text-sm mb-6 h-10">Update shipment status, verify condition, and transfer custody.</p>
            <span className="flex items-center gap-2 font-semibold bg-white/20 px-4 py-2 rounded-full text-sm">
              Enter Portal <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* Consumer Card */}
          <button 
            onClick={() => onNavigate(UserRole.CONSUMER)}
            className="group bg-blue-600 hover:bg-blue-500 text-white p-8 rounded-2xl transition-all shadow-lg hover:shadow-blue-500/20 flex flex-col items-center"
          >
            <div className="mb-4 transform group-hover:scale-110 transition-transform">
               <Users className="w-14 h-14" />
            </div>
            <h3 className="text-xl font-bold mb-2">Consumer Portal</h3>
            <p className="text-blue-100 text-sm mb-6 h-10">Track products, verify authenticity, check history, and earn rewards.</p>
            <span className="flex items-center gap-2 font-semibold bg-white/20 px-4 py-2 rounded-full text-sm">
              Enter Portal <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </main>
      
      <footer className="w-full py-8 text-center text-slate-600 text-sm mt-12">
        © 2025 Organic FoodTrace Inc.
      </footer>
    </div>
  );
};

// 2. Tracking Report View (White Theme - like screenshots)
const TrackingReport = ({ product, user, onClose, onReview, notification }: { 
  product: Product, 
  user: UserSession, 
  onClose: () => void, 
  onReview: (rating: number, comment: string) => void,
  notification: string | null 
}) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  if (!product) return null;

  const firstBlock = product.chain[0];
  const lastBlock = product.chain[product.chain.length - 1];

  // Find estimated expiry from the chain if available
  const expiryBlock = product.chain.find(b => b.data.expiryDate);
  const estimatedExpiry = expiryBlock ? expiryBlock.data.expiryDate : null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      {/* Toast Notification Overlay */}
      {notification && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 animate-bounce z-[60] border-2 border-white/20 backdrop-blur-sm">
            <div className="bg-white rounded-full p-1.5 shadow-sm"><Leaf className="w-5 h-5 text-green-600" /></div>
            <div className="flex flex-col">
              <span className="font-bold text-sm">Reward Unlocked!</span>
              <span className="text-xs opacity-90">{notification}</span>
            </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-green-700 text-white p-6 sticky top-0 z-10 shadow-md">
         <div className="max-w-md mx-auto flex items-center justify-between">
            <button onClick={onClose} className="text-white/80 hover:text-white">
              <ArrowRight className="w-6 h-6 rotate-180" />
            </button>
            <h2 className="text-lg font-bold">Product Report</h2>
            <div className="w-6"></div> {/* Spacer */}
         </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        
        {/* Lifecycle Events Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-green-600 px-4 py-3">
             <h3 className="font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5" /> Lifecycle Events
             </h3>
          </div>
          <div className="p-5 relative">
             {/* Vertical Line */}
             <div className="absolute left-[29px] top-6 bottom-6 w-0.5 bg-green-200"></div>

             <div className="space-y-8">
               {product.chain.map((block, idx) => (
                 <div key={block.hash} className="relative pl-10">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-2 border-green-500 flex items-center justify-center z-10">
                       <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 text-xs text-gray-500 font-mono mb-1">
                          <span>{new Date(block.timestamp).toLocaleDateString()}</span>
                          <span className="text-gray-300">|</span>
                          <span>{new Date(block.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          {block.data.verified && <CheckCircle className="w-3 h-3 text-green-500" />}
                       </div>
                       <h4 className="font-bold text-gray-800 text-sm">{block.data.action}</h4>
                       <p className="text-xs text-gray-600 mt-1 whitespace-pre-line">{block.data.details}</p>
                       <p className="text-[10px] text-gray-400 mt-1">
                         By: <span className="font-semibold">{block.data.actor}</span> ({block.data.location})
                       </p>
                    </div>
                 </div>
               ))}
               
               {/* Estimated Event */}
               <div className="relative pl-10 opacity-75">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center z-10">
                       <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 text-xs text-gray-500 font-mono mb-1">
                          <span>{estimatedExpiry ? new Date(estimatedExpiry).toLocaleDateString() : '--/--/----'}</span>
                       </div>
                       <h4 className="font-bold text-gray-800 text-sm">Estimated Consumption</h4>
                       <p className="text-xs text-gray-600 mt-1">Projected end of lifecycle / Expiry.</p>
                    </div>
                 </div>
             </div>
          </div>
        </div>

        {/* Lifecycle Journey Map */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="bg-green-600 px-4 py-3">
             <h3 className="font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Lifecycle Journey
             </h3>
          </div>
          <div className="p-4 bg-blue-50 min-h-[200px] flex items-center justify-center relative">
              {/* Simple CSS/SVG Map Abstraction */}
              <svg viewBox="0 0 400 200" className="w-full h-full opacity-40 absolute inset-0">
                  <path d="M50,150 Q100,50 200,100 T350,150" fill="none" stroke="#22c55e" strokeWidth="2" strokeDasharray="5,5" />
                  <circle cx="50" cy="150" r="5" fill="#22c55e" />
                  <circle cx="200" cy="100" r="5" fill="#22c55e" />
                  <circle cx="350" cy="150" r="5" fill="#22c55e" />
              </svg>
              <div className="relative z-10 text-center w-full flex justify-around">
                 <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Origin</p>
                    <p className="font-bold text-gray-700 text-sm max-w-[100px]">{firstBlock.data.location}</p>
                 </div>
                 <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Current</p>
                    <p className="font-bold text-gray-700 text-sm max-w-[100px]">{lastBlock.data.location}</p>
                 </div>
              </div>
          </div>
        </div>

        {/* Product Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-green-600 px-4 py-3">
             <h3 className="font-bold text-white flex items-center gap-2">
                <Box className="w-5 h-5" /> Product Overview
             </h3>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900">Product Name</h4>
              <p className="text-sm text-gray-600">{product.name}</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900">Origin</h4>
              <p className="text-sm text-gray-600">{product.origin}</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900">Production Date</h4>
              <p className="text-sm text-gray-600">{new Date(product.productionDate).toLocaleDateString()}</p>
            </div>
            {product.certificate && (
               <div className={`p-3 rounded border ${product.certificate.isValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                 <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                   Certificate 
                   {product.certificate.isValid ? <CheckCircle className="w-4 h-4 text-green-600"/> : <AlertCircle className="w-4 h-4 text-red-600"/>}
                 </h4>
                 <p className="text-xs text-gray-600 mt-1 italic">"{product.certificate.verificationReason}"</p>
               </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
           <h3 className="font-bold text-gray-800 mb-4">Reviews & Ratings</h3>
           <div className="flex items-center gap-1 mb-4">
             {[1,2,3,4,5].map(s => (
                <button key={s} onClick={() => setRating(s)} className="focus:outline-none">
                  <Star className={`w-6 h-6 ${s <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                </button>
             ))}
           </div>
           <textarea 
             className="w-full border border-gray-200 rounded p-2 text-sm text-black mb-2"
             placeholder="Leave a review..."
             rows={3}
             value={comment}
             onChange={(e) => setComment(e.target.value)}
           />
           <button 
             onClick={() => {
                onReview(rating, comment);
                setComment('');
             }}
             className="w-full bg-slate-900 text-white py-2 rounded font-semibold text-sm hover:bg-slate-800"
           >
             Submit Review
           </button>

           <div className="mt-6 space-y-4">
              {product.reviews.length === 0 && <p className="text-xs text-gray-400 text-center">No reviews yet.</p>}
              {product.reviews.map((r, i) => (
                <div key={i} className="border-b border-gray-100 pb-2 last:border-0">
                   <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-xs">{r.user}</span>
                      <div className="flex text-yellow-400">
                        {Array.from({length: r.rating}).map((_,j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                      </div>
                   </div>
                   <p className="text-xs text-gray-600">{r.comment}</p>
                </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

// 3. Authentication Component
const AuthScreen = ({ role, onLogin }: { role: UserRole, onLogin: (user: UserAccount) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    shopName: '',
    phone: '',
    location: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would validate against a backend
    const newUser: UserAccount = {
       username: formData.username,
       password: formData.password,
       name: isLogin ? formData.username : formData.name, // Simplified for demo
       role: role,
       walletBalance: 0,
       claimedIds: [],
       history: [],
       shopName: formData.shopName,
       phone: formData.phone,
       location: formData.location
    };
    onLogin(newUser);
  };

  const roleColors = {
    [UserRole.PRODUCER]: "green",
    [UserRole.DISTRIBUTOR]: "purple",
    [UserRole.CONSUMER]: "blue",
    [UserRole.NONE]: "gray"
  };
  const color = roleColors[role];

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
       <div className={`bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl w-full max-w-md border-t-4 border-t-${color}-500`}>
          <div className="text-center mb-8">
             <h3 className="text-2xl font-bold mb-1">{isLogin ? 'Sign In' : 'Create Account'}</h3>
             <p className={`text-${color}-400 text-sm font-semibold uppercase tracking-wider`}>{role} Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
             {!isLogin && (
                <>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Full Name</label>
                    <input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-white outline-none" placeholder="John Doe" />
                  </div>
                  {role === UserRole.DISTRIBUTOR && (
                     <>
                        <div>
                           <label className="text-xs text-slate-400 block mb-1">Shop / Company Name</label>
                           <input required value={formData.shopName} onChange={e=>setFormData({...formData, shopName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-white outline-none" placeholder="Logistics Co." />
                        </div>
                        <div>
                           <label className="text-xs text-slate-400 block mb-1">Location / Hub</label>
                           <input required value={formData.location} onChange={e=>setFormData({...formData, location: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-white outline-none" placeholder="New York" />
                        </div>
                     </>
                  )}
                  {(role === UserRole.PRODUCER || role === UserRole.DISTRIBUTOR) && (
                     <div>
                        <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
                        <input required value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-white outline-none" placeholder="+1 555-0000" />
                     </div>
                  )}
                </>
             )}

             <div>
                <label className="text-xs text-slate-400 block mb-1">Username</label>
                <div className="relative">
                   <User className="w-4 h-4 absolute left-3 top-3.5 text-slate-500"/>
                   <input required value={formData.username} onChange={e=>setFormData({...formData, username: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 pl-10 text-white focus:border-white outline-none" placeholder="username" />
                </div>
             </div>
             
             <div>
                <label className="text-xs text-slate-400 block mb-1">Password</label>
                 <div className="relative">
                   <Lock className="w-4 h-4 absolute left-3 top-3.5 text-slate-500"/>
                   <input required type="password" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-3 pl-10 text-white focus:border-white outline-none" placeholder="••••••" />
                </div>
             </div>

             <button type="submit" className={`w-full bg-${color}-600 hover:bg-${color}-500 text-white py-3 rounded-lg font-bold mt-2 transition-colors`}>
                {isLogin ? 'Enter Portal' : 'Register'}
             </button>
          </form>

          <div className="mt-6 text-center border-t border-slate-700 pt-4">
             <p className="text-sm text-slate-400">
                {isLogin ? "Don't have an account?" : "Already registered?"}
                <button onClick={() => setIsLogin(!isLogin)} className={`ml-2 text-${color}-400 hover:underline`}>
                   {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
             </p>
          </div>
       </div>
    </div>
  );
};


// 4. Main Logic Container
const App = () => {
  const [view, setView] = useState<'HOME' | 'PRODUCER' | 'CONSUMER' | 'DISTRIBUTOR'>('HOME');
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [products, setProducts] = useState<Record<string, Product>>(initialProducts);
  
  // Database Simulation
  const [registeredUsers, setRegisteredUsers] = useState<UserAccount[]>([
     { username: 'producer', password: '123', name: 'Alpine Organic Farms', role: UserRole.PRODUCER, walletBalance: 0, claimedIds: [], history: [], phone: '+1 555-0199', email: 'contact@alpine.com', location: 'Switzerland' },
     { username: 'distributor', password: '123', name: 'Fast Logistics', role: UserRole.DISTRIBUTOR, walletBalance: 0, claimedIds: [], history: [], phone: '+1 555-0200', shopName: 'Fast Logistics Hub', location: 'New York' },
     { username: 'consumer', password: '123', name: 'Jane Doe', role: UserRole.CONSUMER, walletBalance: 50, claimedIds: [], history: [] } // Existing user with tokens
  ]);

  // Producer Form State
  const [prodForm, setProdForm] = useState({
    productName: '', 
    origin: '', 
    productionDate: '',
    harvestDate: ''
  });
  const [certFile, setCertFile] = useState<File | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{isValid: boolean, reason: string} | null>(null);
  const [generatedQR, setGeneratedQR] = useState<string | null>(null);

  // Distributor State
  const [distUpdateForm, setDistUpdateForm] = useState({
     condition: 'Good Condition',
     expiryDate: '',
     rating: 5,
     comment: ''
  });

  // Consumer/Scan State
  const [scanInput, setScanInput] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [showConsumerWallet, setShowConsumerWallet] = useState(false);
  
  // Auth UI State
  const [showAuth, setShowAuth] = useState(false);
  const [authTargetRole, setAuthTargetRole] = useState<UserRole>(UserRole.NONE);

  // --- Effects ---
  useEffect(() => {
    if(notification) {
      const timer = setTimeout(() => setNotification(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // --- Handlers ---
  const handleNavigate = (role: UserRole) => {
    // Check if we need auth first
    if (role === UserRole.CONSUMER) {
        // Consumer has a special "Landing" that offers Guest or Login
        setView('CONSUMER');
        setCurrentUser(null); // Reset user
    } else {
        // Producer/Distributor must login
        setAuthTargetRole(role);
        setShowAuth(true);
        setView(role as any);
    }
  };

  const handleAuthSuccess = (user: UserAccount) => {
     // Check if user exists or register new
     const existing = registeredUsers.find(u => u.username === user.username && u.role === user.role);
     
     if (existing) {
        if (existing.password === user.password) {
            setCurrentUser(existing);
            setShowAuth(false);
        } else {
            alert("Invalid Credentials");
        }
     } else {
        // Register new
        setRegisteredUsers([...registeredUsers, user]);
        setCurrentUser(user);
        setShowAuth(false);
     }
  };

  const handleLogout = () => {
     setCurrentUser(null);
     setView('HOME');
     setShowAuth(false);
     setAuthTargetRole(UserRole.NONE);
     setActiveProduct(null);
     setShowConsumerWallet(false);
     setProdForm({ productName: '', origin: '', productionDate: '', harvestDate: '' });
     setCertFile(null);
     setVerificationResult(null);
  };

  // Special handler for Consumer selection (Guest vs Login)
  const handleConsumerChoice = (choice: 'GUEST' | 'LOGIN') => {
      if (choice === 'GUEST') {
          setCurrentUser({
              username: 'guest',
              name: 'Guest User',
              role: UserRole.CONSUMER,
              walletBalance: 0,
              claimedIds: [],
              history: []
          });
      } else {
          setAuthTargetRole(UserRole.CONSUMER);
          setShowAuth(true);
      }
  };

  const handleVerifyDocument = async () => {
     if (!certFile || !prodForm.productName) {
         alert("Please enter a Product Name and upload a file first.");
         return;
     }
     
     setIsVerifying(true);
     setVerificationResult(null);
     
     try {
         const base64 = await fileToBase64(certFile);
         const result = await verifyCertificate(base64, certFile.type, prodForm.productName);
         setVerificationResult(result);
     } catch (e) {
         console.error(e);
         setVerificationResult({ isValid: false, reason: "AI Service Error" });
     }
     
     setIsVerifying(false);
  };

  const handleProducerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.productName || !prodForm.origin || !currentUser) return;

    let certData: any = undefined;

    // Use existing verification result if available, otherwise manual/unverified
    if (certFile) {
        if (verificationResult) {
            certData = {
                fileName: certFile.name,
                isValid: verificationResult.isValid,
                verificationReason: verificationResult.reason
            };
        } else {
            certData = {
                fileName: certFile.name,
                isValid: false,
                verificationReason: "Document uploaded but not verified by AI."
            };
        }
    }

    // Auto-fill details from Logged In User Profile
    const formattedDetails = `
      Producer: ${currentUser.name}
      Contact: ${currentUser.email || 'N/A'} | ${currentUser.phone || 'N/A'}
      Harvest/Packed Date: ${prodForm.harvestDate}
      
      Batch Info: Initial production entry.
    `.trim();

    const blockData: BlockData = {
        timestamp: new Date().toISOString(),
        actor: currentUser.name, 
        role: UserRole.PRODUCER,
        location: prodForm.origin, // Use Origin from form as production site
        action: 'Produced & Certified',
        details: formattedDetails,
        verified: certData ? certData.isValid : false
    };

    const newId = `prod-${Date.now()}`;
    const genesis = createGenesisBlock(blockData);
    
    const newProduct: Product = {
        id: newId,
        name: prodForm.productName,
        origin: prodForm.origin,
        productionDate: prodForm.productionDate,
        chain: [genesis],
        certificate: certData,
        reviews: []
    };

    setProducts(prev => ({...prev, [newId]: newProduct}));
    setGeneratedQR(newId);

    // Update History
    const newHistory = [newId, ...currentUser.history];
    updateUserHistory(newHistory);
  };

  const updateUserHistory = (newHistory: string[]) => {
      if (!currentUser) return;
      const updatedUser = { ...currentUser, history: newHistory };
      setCurrentUser(updatedUser);
      
      // Update in "DB"
      setRegisteredUsers(prev => prev.map(u => 
          u.username === currentUser.username ? { ...u, history: newHistory } : u
      ));
  }

  const handleScan = (id: string) => {
    const product = products[id];
    if (product) {
       setActiveProduct(product);
       
       if (currentUser) {
           // Add to history if not exists
           if (!currentUser.history.includes(id)) {
               updateUserHistory([id, ...currentUser.history]);
           }

           // Reward Logic
           if (currentUser.role === UserRole.CONSUMER && currentUser.username !== 'guest') {
              const userRecord = registeredUsers.find(u => u.username === currentUser.username);
              
              if (userRecord && !userRecord.claimedIds.includes(id)) {
                // Award Tokens
                const newBalance = userRecord.walletBalance + GREEN_TOKEN_REWARD;
                const newClaimed = [...userRecord.claimedIds, id];
                
                // Update Database
                const updatedUsers = registeredUsers.map(u => 
                    u.username === currentUser.username ? { ...u, walletBalance: newBalance, claimedIds: newClaimed } : u
                );
                setRegisteredUsers(updatedUsers);
                
                // Update Session
                setCurrentUser({ ...currentUser, walletBalance: newBalance, claimedIds: newClaimed });
                
                setNotification(`+${GREEN_TOKEN_REWARD} Green Tokens Earned!`);
              }
           }
       }
    } else {
        alert("Product ID not found in blockchain.");
    }
  };

  const handleDistributorUpdate = () => {
     if (!activeProduct || !currentUser) return;
     
     const lastBlock = activeProduct.chain[activeProduct.chain.length - 1];
     const actionTimestamp = new Date().toISOString();
     
     // Use Profile Data
     const details = `
        Condition: ${distUpdateForm.condition}
        Shop: ${currentUser.shopName || currentUser.name}
        Contact: ${currentUser.phone || 'N/A'}
        ${distUpdateForm.comment ? `Note: ${distUpdateForm.comment}` : ''}
     `.trim();

     const newData: BlockData = {
        timestamp: actionTimestamp,
        actor: currentUser.name,
        role: UserRole.DISTRIBUTOR,
        location: `${currentUser.shopName || currentUser.name}, ${currentUser.location}`,
        action: "Received & Verified",
        details: details,
        verified: true,
        expiryDate: distUpdateForm.expiryDate
     };

     const newBlock = createNextBlock(lastBlock, newData);
     
     let updatedReviews = [...activeProduct.reviews];
     if (distUpdateForm.comment) {
         updatedReviews.push({
             user: currentUser.name,
             rating: distUpdateForm.rating,
             comment: distUpdateForm.comment,
             timestamp: actionTimestamp
         });
     }

     const updatedProduct = {
        ...activeProduct,
        chain: [...activeProduct.chain, newBlock],
        reviews: updatedReviews
     };

     setProducts(prev => ({...prev, [activeProduct.id]: updatedProduct}));
     
     // Update History
     if (!currentUser.history.includes(activeProduct.id)) {
         updateUserHistory([activeProduct.id, ...currentUser.history]);
     }

     setActiveProduct(updatedProduct);
     alert("Shipment received and blockchain updated!");
     setActiveProduct(null);
     setScanInput('');
  };

  const handleReview = (rating: number, comment: string) => {
      if(!activeProduct || !currentUser) return;
      const newReview = {
          user: currentUser.name,
          rating,
          comment,
          timestamp: new Date().toISOString()
      };
      const updatedProduct = {
          ...activeProduct,
          reviews: [newReview, ...activeProduct.reviews]
      };
      setProducts(prev => ({...prev, [activeProduct.id]: updatedProduct}));
      setActiveProduct(updatedProduct);
  };

  // --- Render Views ---

  if (view === 'HOME') {
    return <Home onNavigate={handleNavigate} />;
  }

  // Common Header
  const PortalHeader = () => (
    <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-2">
            <button onClick={() => setView('HOME')} className="text-slate-400 hover:text-white">
                <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <h2 className="text-white font-bold">{currentUser?.role || view} PORTAL</h2>
        </div>
        <div className="text-white flex items-center gap-4">
            {currentUser && (
                <>
                    <span className="text-sm text-slate-400 flex items-center gap-2 hidden md:flex">
                        <User className="w-4 h-4" /> {currentUser.name}
                    </span>
                    {currentUser.role === UserRole.CONSUMER && currentUser.username !== 'guest' && (
                        <button 
                            onClick={() => setShowConsumerWallet(!showConsumerWallet)}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full border text-sm font-bold transition-all ${showConsumerWallet ? 'bg-green-600 border-green-500 text-white' : 'bg-green-900/50 border-green-700 text-green-400'}`}
                        >
                            <Leaf className="w-4 h-4" /> {currentUser.walletBalance}
                        </button>
                    )}
                    <button onClick={handleLogout} className="text-slate-400 hover:text-red-400 ml-2" title="Logout">
                        <LogOut className="w-5 h-5" />
                    </button>
                </>
            )}
        </div>
    </div>
  );

  // Auth Screen Intercept
  if (showAuth) {
      return (
          <>
            <PortalHeader />
            <AuthScreen role={authTargetRole} onLogin={handleAuthSuccess} />
          </>
      );
  }

  // Producer View
  if (view === 'PRODUCER') {
    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <PortalHeader />
            <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl">
                    <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
                        <div className="bg-green-600/20 p-2 rounded-lg">
                           <Sprout className="w-6 h-6 text-green-400"/> 
                        </div>
                        <div>
                           <h3 className="text-xl font-bold">Register New Harvest</h3>
                           <p className="text-slate-400 text-xs">Logged in as {currentUser?.name}</p>
                        </div>
                    </div>
                    
                    <form onSubmit={handleProducerSubmit} className="space-y-6">
                        {/* Auto-filled Producer Info Display */}
                        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                             <div className="flex items-center gap-2 text-sm text-green-400 mb-2 font-bold uppercase">
                                <User className="w-4 h-4" /> Authenticated Producer
                             </div>
                             <div className="grid grid-cols-2 gap-4 text-sm">
                                 <div>
                                     <span className="block text-xs text-slate-500">Name</span>
                                     <span className="text-slate-300">{currentUser?.name}</span>
                                 </div>
                                 <div>
                                     <span className="block text-xs text-slate-500">Contact</span>
                                     <span className="text-slate-300">{currentUser?.phone}</span>
                                 </div>
                             </div>
                        </div>

                        <div className="border-t border-slate-700 pt-4 space-y-4">
                           <h4 className="text-green-400 font-semibold text-sm uppercase tracking-wider">Product Information</h4>
                           
                           <div>
                              <label className="block text-xs text-slate-400 mb-1">Product Name</label>
                              <input 
                                type="text" 
                                required
                                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 focus:border-green-500 outline-none transition-colors text-white text-sm"
                                value={prodForm.productName}
                                onChange={e => setProdForm({...prodForm, productName: e.target.value})}
                                placeholder="e.g. Raw Organic Honey - Batch 204"
                              />
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-slate-400 mb-1">Origin / Farm Location</label>
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white text-sm"
                                        value={prodForm.origin}
                                        onChange={e => setProdForm({...prodForm, origin: e.target.value})}
                                        placeholder="e.g. California, USA"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-slate-400 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Production Date</label>
                                    <input 
                                        type="date" 
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white text-sm"
                                        value={prodForm.productionDate}
                                        onChange={e => setProdForm({...prodForm, productionDate: e.target.value})}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs text-slate-400 mb-1 flex items-center gap-1"><Box className="w-3 h-3"/> Date Harvested / Packed</label>
                                    <input 
                                        type="date" 
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white text-sm"
                                        value={prodForm.harvestDate}
                                        onChange={e => setProdForm({...prodForm, harvestDate: e.target.value})}
                                    />
                                </div>
                           </div>
                        </div>

                        <div className="border-t border-slate-700 pt-4">
                             <div className="flex justify-between items-center mb-2">
                                <label className="block text-xs text-slate-400">Certificate (Optional)</label>
                                {verificationResult && (
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${verificationResult.isValid ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
                                        {verificationResult.isValid ? "VERIFIED" : "INVALID"}
                                    </span>
                                )}
                             </div>
                             
                             <div className="flex gap-4 items-start">
                                 <div className="flex-1 border-2 border-dashed border-slate-600 rounded-lg p-4 hover:border-green-500 transition-all cursor-pointer relative group bg-slate-900/50">
                                    <input 
                                        type="file" 
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        accept="image/*,.pdf"
                                        onChange={e => {
                                            setCertFile(e.target.files?.[0] || null);
                                            setVerificationResult(null); // Reset when file changes
                                        }}
                                    />
                                    <div className="flex items-center gap-3">
                                        <div className="bg-slate-700 p-2 rounded-full">
                                            <Upload className="w-5 h-5 text-slate-300" />
                                        </div>
                                        <div className="overflow-hidden">
                                            <p className="text-sm font-semibold text-slate-300 truncate w-40 md:w-full">
                                                {certFile ? certFile.name : "Choose File..."}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <button 
                                    type="button"
                                    onClick={handleVerifyDocument}
                                    disabled={!certFile || isVerifying}
                                    className={`px-4 py-4 rounded-lg font-bold text-xs flex flex-col items-center justify-center gap-1 shadow-lg transition-all w-28 ${!certFile ? 'bg-slate-700 text-slate-500' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
                                >
                                    {isVerifying ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <Cpu className="w-4 h-4" />
                                    )}
                                    <span>Verify AI</span>
                                </button>
                            </div>
                            
                            {/* Verification Feedback Area */}
                            {verificationResult && (
                                <div className={`mt-3 p-3 rounded text-xs border ${verificationResult.isValid ? 'bg-green-900/20 border-green-800 text-green-200' : 'bg-red-900/20 border-red-800 text-red-200'}`}>
                                    <span className="font-bold">{verificationResult.isValid ? "Success:" : "Notice:"}</span> {verificationResult.reason}
                                </div>
                            )}
                        </div>

                        <button 
                            type="submit" 
                            className="w-full py-4 rounded-lg font-bold text-base flex justify-center items-center gap-2 shadow-lg bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white transform hover:scale-[1.01] transition-all"
                        >
                             <ShieldCheck className="w-5 h-5" /> Register to Blockchain
                        </button>
                    </form>
                </div>

                {/* QR & History Column */}
                <div className="flex flex-col gap-6">
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl h-fit">
                        <h3 className="text-lg font-bold mb-6 text-center text-white">Generated Asset</h3>
                        {generatedQR ? (
                            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
                                <QRCodeDisplay data={generatedQR} size={220} />
                                <div className="mt-6 text-center">
                                    <p className="text-green-400 font-bold text-lg mb-1">Registration Complete</p>
                                    <p className="text-slate-400 text-xs mb-4 break-all">Block ID: {generatedQR}</p>
                                    <button 
                                        onClick={() => {
                                            setGeneratedQR(null);
                                            setProdForm({ productName: '', origin: '', productionDate: '', harvestDate: '' });
                                            setCertFile(null);
                                            setVerificationResult(null);
                                        }} 
                                        className="text-sm text-blue-400 hover:text-blue-300 underline"
                                    >
                                        Register Another Product
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 text-slate-600">
                                <div className="bg-slate-900 p-6 rounded-full mb-4 border border-slate-700">
                                    <Box className="w-12 h-12 opacity-50" />
                                </div>
                                <p className="text-sm text-center px-4">Fill out the form to generate a blockchain-verified QR code.</p>
                            </div>
                        )}
                    </div>

                    {/* History Section */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex-1">
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                             <History className="w-4 h-4 text-slate-400" /> Recent Activity
                        </h3>
                        {currentUser?.history.length === 0 ? (
                            <p className="text-xs text-slate-500 italic text-center">No products registered yet.</p>
                        ) : (
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                {currentUser?.history.map(id => (
                                    <div key={id} className="bg-slate-900 p-3 rounded border border-slate-700 flex justify-between items-center group cursor-pointer hover:border-green-500/50" onClick={() => setGeneratedQR(id)}>
                                        <div className="truncate text-xs text-slate-300 w-32">{products[id]?.name || 'Unknown Product'}</div>
                                        <div className="text-[10px] text-slate-500 font-mono">...{id.slice(-6)}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
  }

  // Distributor View
  if (view === 'DISTRIBUTOR') {
      return (
        <div className="min-h-screen bg-slate-900 text-white">
            <PortalHeader />
            <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Main Action Area */}
                <div className="lg:col-span-2">
                    {!activeProduct ? (
                        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center max-w-xl mx-auto">
                            <div className="w-16 h-16 bg-slate-900 rounded-full mx-auto flex items-center justify-center mb-4 border border-purple-500/30">
                                <Box className="w-8 h-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Receive Shipment</h3>
                            <p className="text-slate-400 mb-6 text-sm">Scan QR Code or enter Block ID to verify and update the chain.</p>
                            
                            <div className="mb-4">
                                <label className="flex items-center justify-center w-full p-3 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:bg-slate-700 hover:border-slate-500 transition-colors">
                                <Upload className="w-5 h-5 mr-2 text-slate-400" />
                                <span className="text-sm text-slate-300">Upload QR Image</span>
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            const keys = Object.keys(products);
                                            const mockId = keys.length > 0 ? keys[keys.length - 1] : null;
                                            if(mockId) {
                                                setScanInput(mockId);
                                                handleScan(mockId);
                                            } else {
                                                alert("No products in blockchain to simulate scan.");
                                            }
                                        }
                                    }} 
                                    />
                                </label>
                            </div>
                            
                            <div className="relative mb-6">
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 pl-10 text-white outline-none focus:border-purple-500"
                                    placeholder="Block ID / QR Code"
                                    value={scanInput}
                                    onChange={e => setScanInput(e.target.value)}
                                />
                                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                            </div>

                            <button 
                                onClick={() => handleScan(scanInput)}
                                className="w-full bg-purple-600 px-4 py-3 rounded-lg text-sm font-bold hover:bg-purple-500 transition-colors"
                            >
                                Search Product
                            </button>
                        </div>
                    ) : (
                        // Shipment Details Form (After Scan)
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Product Info Card */}
                            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit">
                                <div className="flex items-center gap-2 mb-4">
                                    <Box className="w-5 h-5 text-purple-400" />
                                    <h3 className="font-bold text-lg text-white">Shipment Verified</h3>
                                </div>
                                
                                <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 space-y-3 text-sm mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Product Name</span>
                                        <span className="text-white font-medium">{activeProduct.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Origin</span>
                                        <span className="text-white font-medium">{activeProduct.origin}</span>
                                    </div>
                                </div>
                                <div className="bg-slate-900/50 p-3 rounded border border-purple-900/30">
                                    <p className="text-xs text-purple-300 font-bold mb-1">Distributor Profile:</p>
                                    <p className="text-xs text-slate-400">{currentUser?.shopName} | {currentUser?.location}</p>
                                </div>

                                <button onClick={() => setActiveProduct(null)} className="text-sm text-slate-500 hover:text-white underline mt-4">Cancel & Scan Another</button>
                            </div>

                            {/* Input Form */}
                            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                                <h3 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-purple-400" /> Update Record
                                </h3>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs text-slate-400 block mb-1">Product Condition</label>
                                        <select 
                                            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white text-sm focus:border-purple-500 outline-none"
                                            value={distUpdateForm.condition}
                                            onChange={e => setDistUpdateForm({...distUpdateForm, condition: e.target.value})}
                                        >
                                            <option>Good Condition - Sealed</option>
                                            <option>Packaging Damaged</option>
                                            <option>Temperature Violation</option>
                                            <option>Expired / Rejected</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-xs text-slate-400 block mb-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3"/> Estimated Consumption Time (Expiry)
                                        </label>
                                        <input 
                                            type="date"
                                            required
                                            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white text-sm focus:border-purple-500 outline-none"
                                            value={distUpdateForm.expiryDate}
                                            onChange={e => setDistUpdateForm({...distUpdateForm, expiryDate: e.target.value})}
                                        />
                                    </div>

                                    <div>
                                        <label className="text-xs text-slate-400 block mb-1">Inspection Note / Review</label>
                                        <textarea 
                                            rows={3}
                                            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white text-sm focus:border-purple-500 outline-none"
                                            placeholder="Add notes about quality check..."
                                            value={distUpdateForm.comment}
                                            onChange={e => setDistUpdateForm({...distUpdateForm, comment: e.target.value})}
                                        />
                                    </div>
                                    
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs text-slate-400">Quality Rating:</span>
                                        <div className="flex">
                                            {[1,2,3,4,5].map(s => (
                                                <Star 
                                                    key={s} 
                                                    className={`w-4 h-4 cursor-pointer ${s <= distUpdateForm.rating ? 'text-yellow-400 fill-current' : 'text-slate-600'}`}
                                                    onClick={() => setDistUpdateForm({...distUpdateForm, rating: s})}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <button 
                                        onClick={handleDistributorUpdate}
                                        className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2 mt-4"
                                    >
                                        <ThumbsUp className="w-4 h-4" /> Confirm & Update Chain
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* History Sidebar */}
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl h-fit">
                    <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                            <History className="w-4 h-4 text-purple-400" /> Processed History
                    </h3>
                    {currentUser?.history.length === 0 ? (
                        <p className="text-xs text-slate-500 italic text-center">No shipments processed yet.</p>
                    ) : (
                        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                            {currentUser?.history.map(id => (
                                <div key={id} className="bg-slate-900 p-3 rounded border border-slate-700 hover:border-purple-500/50">
                                    <div className="truncate text-xs text-slate-300 w-full mb-1">{products[id]?.name || 'Unknown Product'}</div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] text-slate-500 font-mono">...{id.slice(-6)}</span>
                                        <span className="text-[10px] text-green-500">Updated</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
      );
  }

  // Consumer View
  if (view === 'CONSUMER') {
      if (activeProduct) {
          return <TrackingReport 
                    product={activeProduct} 
                    user={currentUser!} 
                    onClose={() => setActiveProduct(null)} 
                    onReview={handleReview}
                    notification={notification}
                 />;
      }
      
      // Consumer Choice Screen if not logged in
      if (!currentUser) {
          return (
              <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center">
                  <PortalHeader />
                  <div className="flex-1 flex flex-col justify-center items-center p-4 w-full max-w-4xl">
                      <div className="text-center mb-10">
                          <h2 className="text-3xl font-bold mb-2">Welcome to Consumer Portal</h2>
                          <p className="text-slate-400">Track origin, verify quality, and earn rewards.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
                          <button 
                            onClick={() => handleConsumerChoice('LOGIN')}
                            className="bg-blue-600 hover:bg-blue-500 p-8 rounded-xl flex flex-col items-center text-center transition-transform hover:scale-105"
                          >
                              <div className="bg-white/20 p-4 rounded-full mb-4">
                                  <User className="w-8 h-8 text-white" />
                              </div>
                              <h3 className="text-xl font-bold mb-2">Login / Sign Up</h3>
                              <p className="text-blue-100 text-sm">Create an account to save your scan history and collect Green Tokens.</p>
                          </button>

                          <button 
                             onClick={() => handleConsumerChoice('GUEST')}
                             className="bg-slate-800 hover:bg-slate-700 border border-slate-600 p-8 rounded-xl flex flex-col items-center text-center transition-transform hover:scale-105"
                          >
                              <div className="bg-slate-700 p-4 rounded-full mb-4">
                                  <Search className="w-8 h-8 text-slate-300" />
                              </div>
                              <h3 className="text-xl font-bold mb-2">Continue as Guest</h3>
                              <p className="text-slate-400 text-sm">Quickly scan a product code without creating an account.</p>
                          </button>
                      </div>
                  </div>
              </div>
          );
      }

      // Wallet / History View (If Toggled)
      if (showConsumerWallet && currentUser.username !== 'guest') {
          return (
            <div className="min-h-screen bg-slate-900 text-white relative">
                 <PortalHeader />
                 <div className="max-w-2xl mx-auto p-6 mt-6">
                    <button onClick={() => setShowConsumerWallet(false)} className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white">
                        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Scanner
                    </button>

                    <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-2xl p-8 mb-8 shadow-xl relative overflow-hidden">
                        <Leaf className="absolute -right-10 -bottom-10 w-48 h-48 text-white/10 rotate-12" />
                        <h3 className="text-green-100 text-sm font-semibold mb-2">Total Balance</h3>
                        <div className="text-5xl font-bold text-white mb-2">{currentUser.walletBalance}</div>
                        <p className="text-green-200 text-sm">Green Tokens Available</p>
                    </div>

                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <History className="w-5 h-5" /> Transaction History
                    </h3>

                    <div className="space-y-4">
                        {currentUser.history.length === 0 ? (
                            <p className="text-slate-500 text-center py-10">No scans yet. Scan products to earn tokens!</p>
                        ) : (
                            currentUser.history.map((id, index) => {
                                const isReward = currentUser.claimedIds.includes(id);
                                return (
                                    <div key={`${id}-${index}`} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-slate-700 p-2.5 rounded-full">
                                                <Scan className="w-5 h-5 text-slate-300" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm text-white mb-0.5">{products[id]?.name || 'Unknown Item'}</div>
                                                <div className="text-xs text-slate-500 font-mono">ID: {id}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {isReward ? (
                                                 <span className="text-green-400 font-bold flex items-center gap-1 text-sm">
                                                    + {GREEN_TOKEN_REWARD} <Leaf className="w-3 h-3" />
                                                 </span>
                                            ) : (
                                                <span className="text-slate-500 text-xs">Scanned</span>
                                            )}
                                        </div>
                                    </div>
                                )
                            })
                        )}
                    </div>
                 </div>
            </div>
          );
      }

      // Logged in (or Guest) Consumer Scan View
      return (
        <div className="min-h-screen bg-slate-900 text-white relative">
            <PortalHeader />
            
            <div className="max-w-md mx-auto p-6 mt-10">
                 <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center shadow-xl">
                    <div className="w-20 h-20 bg-slate-900 rounded-full mx-auto flex items-center justify-center mb-6 border-2 border-slate-700">
                        <Search className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Scan Product</h3>
                    <p className="text-slate-400 mb-8">
                        {currentUser.username === 'guest' 
                          ? "Guest Mode: Scan to verify. Login to earn tokens." 
                          : "Scan the QR code on your organic product to verify its journey and earn rewards."}
                    </p>
                    
                    <div className="relative mb-6">
                        <input 
                            type="text" 
                            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 pl-12 text-white outline-none focus:border-green-500"
                            placeholder="Enter Product ID or Upload QR"
                            value={scanInput}
                            onChange={e => setScanInput(e.target.value)}
                        />
                        <div className="absolute left-4 top-4 text-slate-500">
                            <Box className="w-6 h-6" />
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="flex items-center justify-center w-full p-3 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:bg-slate-700 hover:border-slate-500 transition-colors">
                           <Upload className="w-5 h-5 mr-2 text-slate-400" />
                           <span className="text-sm text-slate-300">Upload QR Image</span>
                           <input 
                              type="file" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    const mockId = Object.keys(products)[0]; 
                                    if(mockId) {
                                        setScanInput(mockId);
                                        handleScan(mockId);
                                    } else {
                                        alert("No products in blockchain to simulate scan.");
                                    }
                                }
                              }} 
                            />
                        </label>
                    </div>

                    <button 
                        onClick={() => handleScan(scanInput)}
                        className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-lg font-bold shadow-lg shadow-green-900/20"
                    >
                        View Product Journey
                    </button>

                     <div className="mt-8 pt-6 border-t border-slate-700">
                             <p className="text-xs text-slate-500 mb-2">Try these IDs:</p>
                             <div className="flex flex-wrap gap-2 justify-center">
                                {Object.keys(products).map(id => (
                                    <button key={id} onClick={() => setScanInput(id)} className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded-full">
                                        {id}
                                    </button>
                                ))}
                             </div>
                    </div>
                 </div>
            </div>
        </div>
      );
  }

  return <div>Error</div>;
};

export default App;
