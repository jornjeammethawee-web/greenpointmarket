'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'test' && password === '1234') {
      setIsLoggedIn(true);
    } else {
      setError('Invalid credentials. Use: test / 1234');
    }
  };

  if (isLoggedIn) return <CategoriesPage />;

  return (
    <div className="min-h-screen bg-red-500 flex flex-col items-center justify-center p-4">
      <div className="fixed top-0 left-0 right-0 h-11 bg-red-500 flex items-center justify-between px-4 text-white text-sm font-semibold z-10">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 border border-white rounded-sm">
            <div className="w-full h-1/2 bg-white"></div>
          </div>
          <div className="w-4 h-4 border border-white rounded-sm">
            <div className="w-full h-3/4 bg-white"></div>
          </div>
          <div className="w-4 h-4 border border-white rounded-sm bg-white"></div>
        </div>
      </div>

      <div className="w-full max-w-sm mt-16">
        <div className="text-center mb-8">
          <h1 className="text-white text-3xl font-bold mb-4">GreenPoint<br />Market</h1>
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="w-full h-full bg-white/20 rounded-full flex items-center justify-center">
              <div className="text-6xl">🛒</div>
            </div>
            <div className="absolute -top-2 -right-2 text-2xl">⭐</div>
            <div className="absolute top-4 -left-2 text-xl">✨</div>
            <div className="absolute -bottom-1 left-4 text-lg">❤️</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm mb-2">Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-gray-200 rounded-lg border-none outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-gray-200 rounded-lg border-none outline-none"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit"
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
            >
              เข้าสู่ระบบ
            </button>
          </form>
        </div>

        <div className="flex justify-center mt-8">
          <div className="w-32 h-1 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

function CategoriesPage() {
  type PageType = 'categories' | 'Water' | 'snacks' | 'Various' | 'Instant' | 'cart' | 'payment' | 'confirmation';
  const [currentPage, setCurrentPage] = useState<PageType>('categories');
  const [cartItems, setCartItems] = useState<Array<{id:number, name:string, price:number}>>([]);

  const categories = [
    { id: 1, name: 'Water', icon: '🥤' },
    { id: 2, name: 'snacks', icon: '🍿' },
    { id: 3, name: 'Various', icon: '📦' },
    { id: 4, name: 'Instant', icon: '🍜' },
  ];

  const products = {
    Water: [
      { id: 1, name: 'น้ำดื่ม 500ml', price: 15, image: '/images/water1.jpg' },
      { id: 2, name: 'น้ำแร่', price: 20, image: '/images/water2.jpg' },
    ],
    snacks: [
      { id: 1, name: 'ขนมผิง', price: 30, image: '/images/snack1.jpg' },
      { id: 2, name: 'โดนัท', price: 20, image: '/images/snack2.jpg' },
    ],
    Various: [
      { id: 1, name: 'ไข่เค็ม', price: 10, image: '/images/various1.jpg' },
      { id: 2, name: 'ขนมอบกรอบ', price: 25, image: '/images/various2.jpg' },
    ],
    Instant: [
      { id: 1, name: 'มาม่า', price: 12, image: '/images/instant1.jpg' },
      { id: 2, name: 'บะหมี่กึ่งสำเร็จรูป', price: 15, image: '/images/instant2.jpg' },
    ],
  };

  const handleCategoryClick = (id:number) => {
    switch(id){
      case 1: setCurrentPage('Water'); break;
      case 2: setCurrentPage('snacks'); break;
      case 3: setCurrentPage('Various'); break;
      case 4: setCurrentPage('Instant'); break;
    }
  };

  const handleHomeClick = () => setCurrentPage('categories');
  const handleCartClick = () => setCurrentPage('cart');
  const handlePaymentClick = () => setCurrentPage('payment');
  const handleConfirmPayment = () => { setCartItems([]); setCurrentPage('confirmation'); };

  // --- CONFIRMATION PAGE ---
  if(currentPage==='confirmation'){
    return (
      <div className="min-h-screen bg-red-500 flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg w-full max-w-sm text-center space-y-4">
          <div className="text-6xl">✅</div>
          <h2 className="font-bold text-xl">ชำระเงินสำเร็จ</h2>
          <p className="text-gray-700">ขอบคุณที่ใช้บริการ GreenPoint Market ของคุณเรียบร้อยแล้ว</p>
          <button onClick={handleHomeClick} className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors">
            กลับสู่หน้าแรก
          </button>
        </div>
      </div>
    )
  }

  // --- PAYMENT PAGE ---
  if(currentPage==='payment'){
    return (
      <div className="min-h-screen bg-red-500 flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg w-full max-w-sm text-center space-y-6">
          <h2 className="font-bold text-xl">เลือกวิธีชำระเงิน</h2>
          <button onClick={handleConfirmPayment} className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">ชำระผ่านแอป</button>
          <button onClick={handleConfirmPayment} className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">ชำระด้วยเงินสด</button>
          <button onClick={handleCartClick} className="w-full bg-gray-300 text-black py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors">ย้อนกลับไปตะกร้า</button>
        </div>
      </div>
    )
  }

  // --- CART PAGE ---
  if(currentPage==='cart'){
    const total = cartItems.reduce((sum,item)=>sum+item.price,0);
    return (
      <div className="min-h-screen bg-red-500 flex flex-col items-center px-4 pt-16">
        <h2 className="text-white text-xl font-bold mb-4">ตะกร้าของคุณ</h2>
        <div className="bg-white rounded-xl p-4 w-full max-w-sm space-y-2">
          {cartItems.length===0? <p className="text-gray-700 text-center">ไม่มีสินค้าในตะกร้า</p>:
            cartItems.map((item,idx)=>(
              <div key={idx} className="flex justify-between">
                <span>{item.name}</span>
                <span>{item.price} บาท</span>
              </div>
            ))
          }
          {cartItems.length>0 && <div className="mt-4 flex justify-between font-bold"><span>รวมทั้งหมด</span><span>{total} บาท</span></div>}
        </div>
        <div className="flex flex-col gap-2 mt-6 w-full max-w-sm">
          <button onClick={handlePaymentClick} disabled={cartItems.length===0} className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600">
            ชำระเงิน
          </button>
          <button onClick={handleHomeClick} className="w-full bg-gray-300 text-black py-3 rounded-lg font-semibold hover:bg-gray-400">กลับหน้าแรก</button>
        </div>
      </div>
    )
  }

  // --- PRODUCT PAGE ---
  if(['Water','snacks','Various','Instant'].includes(currentPage)){
    const currentProducts = products[currentPage as keyof typeof products];
    return (
      <div className="min-h-screen bg-red-500">
        <div className="fixed top-0 left-0 right-0 h-11 bg-red-500 flex items-center px-4 text-black font-bold z-10">
          <button onClick={handleHomeClick} className="mr-2 text-yellow-300 text-lg">⬅</button>
          {currentPage.toUpperCase()}
        </div>
        <div className="pt-14 px-4 pb-24">
          <div className="bg-red-300 rounded-2xl p-4 space-y-4">
            {currentProducts.map(product=>(
              <div key={product.id} className="flex items-center gap-4">
                <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg"/>
                <div className="flex flex-col">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm">{product.price} บาท</p>
                  <button onClick={()=>setCartItems([...cartItems,product])} className="mt-1 bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600">
                    เพิ่มลงตะกร้า
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={handlePaymentClick} disabled={cartItems.length===0} className="mt-4 w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600">
            ไปชำระเงิน
          </button>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-4 shadow-2xl">
          <div className="flex items-center justify-between max-w-sm mx-auto">
            <button onClick={handleHomeClick} className="flex flex-col items-center gap-1">
              <div className="text-red-500">🏠</div>
              <span className="text-red-500 text-xs font-medium">หน้าแรก</span>
            </button>
            <button onClick={handleCartClick} className="flex flex-col items-center gap-1">
              <div className="text-gray-400">🛒</div>
              <span className="text-gray-400 text-xs">ตะกร้า</span>
            </button>
          </div>
          <div className="flex justify-center mt-2"><div className="w-32 h-1 bg-black rounded-full"></div></div>
        </div>
      </div>
    )
  }

  // --- CATEGORIES PAGE ---
  return (
    <div className="min-h-screen bg-red-500 px-4 pt-16 pb-24">
      <div className="bg-white rounded-xl p-4 mb-6 flex items-center justify-center shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-red-500">📍</span>
          <span className="text-gray-800 font-medium">หมวดหมู่สินค้า</span>
        </div>
      </div>
      <div className="space-y-4">
        {categories.map(category=>(
          <button key={category.id} onClick={()=>handleCategoryClick(category.id)} className="w-full bg-white rounded-xl p-4 flex items-center gap-4 shadow-lg hover:shadow-xl transition-shadow active:scale-95">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">{category.icon}</span>
            </div>
            <span className="text-gray-800 font-medium text-left flex-1">{category.name}</span>
            <div className="text-gray-400">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
