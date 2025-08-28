'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'test' && password === '1234') {
      setIsLoggedIn(true);
    } else {
      setError('Invalid credentials. Use: test / 1234');
    }
  };

  if (isLoggedIn) return <CategoriesPage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
      <div className={`fixed top-0 left-0 right-0 h-11 flex items-center justify-between px-4 text-white text-sm font-semibold z-10 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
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
            <div className={`w-full h-full rounded-full flex items-center justify-center ${isDarkMode ? 'bg-gray-700/50' : 'bg-white/20'}`}>
              <div className="text-6xl">🛒</div>
            </div>
            <div className="absolute -top-2 -right-2 text-2xl">⭐</div>
            <div className="absolute top-4 -left-2 text-xl">✨</div>
            <div className="absolute -bottom-1 left-4 text-lg">❤️</div>
          </div>
        </div>

        <div className={`rounded-2xl p-6 shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full p-3 rounded-lg border-none outline-none ${isDarkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-200 text-black'}`}
                required
              />
            </div>
            <div>
              <label className={`block text-sm mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full p-3 rounded-lg border-none outline-none ${isDarkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-200 text-black'}`}
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              onClick={handleLogin}
              className={`w-full text-white py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'}`}
            >
              เข้าสู่ระบบ
            </button>
          </div>
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-full mt-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            {isDarkMode ? '🌞 โหมดสว่าง' : '🌙 โหมดมืด'}
          </button>
        </div>

        <div className="flex justify-center mt-8">
          <div className={`w-32 h-1 rounded-full ${isDarkMode ? 'bg-white' : 'bg-black'}`}></div>
        </div>
      </div>
    </div>
  );
}

function CategoriesPage({ isDarkMode, setIsDarkMode }: { isDarkMode: boolean; setIsDarkMode: (value: boolean) => void }) {
  type PageType = 'categories' | 'Water' | 'snacks' | 'Various' | 'Instant' | 'cart' | 'payment' | 'confirmation';
  const [currentPage, setCurrentPage] = useState<PageType>('categories');
  const [cartItems, setCartItems] = useState<Array<{id: number; name: string; price: number; emoji: string}>>([]);

  const categories = [
    { id: 1, name: 'Water', icon: '🥤' },
    { id: 2, name: 'snacks', icon: '🍿' },
    { id: 3, name: 'Various', icon: '📦' },
    { id: 4, name: 'Instant', icon: '🍜' },
  ];

  const products = {
    Water: [
      { id: 1, name: 'น้ำดื่ม 500ml', price: 15, emoji: '💧' },
      { id: 2, name: 'น้ำแร่', price: 20, emoji: '🧊' },
      { id: 3, name: 'น้ำอัดลม', price: 25, emoji: '🥤' },
      { id: 4, name: 'น้ำผลไม้', price: 30, emoji: '🧃' },
    ],
    snacks: [
      { id: 1, name: 'ขนมผิง', price: 30, emoji: '🍘' },
      { id: 2, name: 'โดนัท', price: 20, emoji: '🍩' },
      { id: 3, name: 'คุกกี้', price: 35, emoji: '🍪' },
      { id: 4, name: 'ป๊อปคอร์น', price: 40, emoji: '🍿' },
    ],
    Various: [
      { id: 1, name: 'ไข่เค็ม', price: 10, emoji: '🥚' },
      { id: 2, name: 'ขนมอบกรอบ', price: 25, emoji: '🥨' },
      { id: 3, name: 'นม', price: 18, emoji: '🥛' },
      { id: 4, name: 'ขนมปัง', price: 22, emoji: '🍞' },
    ],
    Instant: [
      { id: 1, name: 'มาม่า', price: 12, emoji: '🍜' },
      { id: 2, name: 'บะหมี่กึ่งสำเร็จรูป', price: 15, emoji: '🍝' },
      { id: 3, name: 'ข้าวผัดกล่อง', price: 45, emoji: '🍱' },
      { id: 4, name: 'แกงกล่อง', price: 35, emoji: '🍛' },
    ],
  };

  const handleCategoryClick = (id: number) => {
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
  if(currentPage === 'confirmation'){
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center px-4 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
        <div className={`rounded-2xl p-8 shadow-lg w-full max-w-sm text-center space-y-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="text-6xl">✅</div>
          <h2 className={`font-bold text-xl ${isDarkMode ? 'text-white' : 'text-black'}`}>ชำระเงินสำเร็จ</h2>
          <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>ขอบคุณที่ใช้บริการ GreenPoint Market ของคุณเรียบร้อยแล้ว</p>
          <button onClick={handleHomeClick} className={`w-full text-white py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'}`}>
            กลับสู่หน้าแรก
          </button>
        </div>
      </div>
    )
  }

  // --- PAYMENT PAGE ---
  if(currentPage === 'payment'){
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center px-4 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
        <div className={`rounded-2xl p-8 shadow-lg w-full max-w-sm text-center space-y-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h2 className={`font-bold text-xl ${isDarkMode ? 'text-white' : 'text-black'}`}>เลือกวิธีชำระเงิน</h2>
          <button onClick={handleConfirmPayment} className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">💳 ชำระผ่านแอป</button>
          <button onClick={handleConfirmPayment} className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">💵 ชำระด้วยเงินสด</button>
          <button onClick={handleCartClick} className={`w-full py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-300 text-black hover:bg-gray-400'}`}>🔙 ย้อนกลับไปตะกร้า</button>
        </div>
      </div>
    )
  }

  // --- CART PAGE ---
  if(currentPage === 'cart'){
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    return (
      <div className={`min-h-screen flex flex-col items-center px-4 pt-16 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
        <div className="flex items-center justify-between w-full max-w-sm mb-4">
          <h2 className="text-white text-xl font-bold">ตะกร้าของคุณ</h2>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg text-sm transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>
        <div className={`rounded-xl p-4 w-full max-w-sm space-y-2 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {cartItems.length === 0 ? <p className={`text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>🛒 ไม่มีสินค้าในตะกร้า</p> :
            cartItems.map((item, idx) => (
              <div key={idx} className={`flex justify-between items-center ${isDarkMode ? 'text-white' : 'text-black'}`}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{item.emoji}</span>
                  <span>{item.name}</span>
                </div>
                <span>{item.price} บาท</span>
              </div>
            ))
          }
          {cartItems.length > 0 && <div className={`mt-4 flex justify-between font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}><span>รวมทั้งหมด</span><span>{total} บาท</span></div>}
        </div>
        <div className="flex flex-col gap-2 mt-6 w-full max-w-sm">
          <button onClick={handlePaymentClick} disabled={cartItems.length === 0} className={`w-full text-white py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'} ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
            💳 ชำระเงิน
          </button>
          <button onClick={handleHomeClick} className={`w-full py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-300 text-black hover:bg-gray-400'}`}>🏠 กลับหน้าแรก</button>
        </div>
      </div>
    )
  }

  // --- PRODUCT PAGE ---
  if(['Water', 'snacks', 'Various', 'Instant'].includes(currentPage)){
    const currentProducts = products[currentPage as keyof typeof products];
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
        <div className={`fixed top-0 left-0 right-0 h-11 flex items-center justify-between px-4 font-bold z-10 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-red-500 text-black'}`}>
          <div className="flex items-center">
            <button onClick={handleHomeClick} className="mr-2 text-yellow-300 text-lg">⬅</button>
            <span>{currentPage.toUpperCase()}</span>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-1 rounded text-sm ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-white/20 text-white'}`}
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>
        <div className="pt-14 px-4 pb-24">
          <div className={`rounded-2xl p-4 space-y-4 ${isDarkMode ? 'bg-gray-800' : 'bg-red-300'}`}>
            {currentProducts.map(product => (
              <div key={product.id} className={`flex items-center gap-4 p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-white/50'}`}>
                <div className="text-4xl">{product.emoji}</div>
                <div className="flex flex-col flex-1">
                  <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>{product.name}</p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{product.price} บาท</p>
                  <button onClick={() => setCartItems([...cartItems, product])} className="mt-2 bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors w-fit">
                    ➕ เพิ่มลงตะกร้า
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={handlePaymentClick} disabled={cartItems.length === 0} className={`mt-4 w-full text-white py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'} ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
            💳 ไปชำระเงิน ({cartItems.length})
          </button>
        </div>
        <div className={`fixed bottom-0 left-0 right-0 rounded-t-3xl p-4 shadow-2xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex items-center justify-between max-w-sm mx-auto">
            <button onClick={handleHomeClick} className="flex flex-col items-center gap-1">
              <div className={`${isDarkMode ? 'text-blue-400' : 'text-red-500'}`}>🏠</div>
              <span className={`text-xs font-medium ${isDarkMode ? 'text-blue-400' : 'text-red-500'}`}>หน้าแรก</span>
            </button>
            <button onClick={handleCartClick} className="flex flex-col items-center gap-1">
              <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`}>🛒</div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`}>ตะกร้า ({cartItems.length})</span>
            </button>
          </div>
          <div className="flex justify-center mt-2"><div className={`w-32 h-1 rounded-full ${isDarkMode ? 'bg-white' : 'bg-black'}`}></div></div>
        </div>
      </div>
    )
  }

  // --- CATEGORIES PAGE ---
  return (
    <div className={`min-h-screen px-4 pt-16 pb-24 ${isDarkMode ? 'bg-gray-900' : 'bg-red-500'}`}>
      <div className={`rounded-xl p-4 mb-6 flex items-center justify-between shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center gap-2">
          <span className={`${isDarkMode ? 'text-blue-400' : 'text-red-500'}`}>📍</span>
          <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>หมวดหมู่สินค้า</span>
        </div>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          {isDarkMode ? '🌞' : '🌙'}
        </button>
      </div>
      <div className="space-y-4">
        {categories.map(category => (
          <button key={category.id} onClick={() => handleCategoryClick(category.id)} className={`w-full rounded-xl p-4 flex items-center gap-4 shadow-lg hover:shadow-xl transition-all active:scale-95 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'}`}>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-gray-700' : 'bg-red-100'}`}>
              <span className="text-2xl">{category.icon}</span>
            </div>
            <span className={`font-medium text-left flex-1 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{category.name}</span>
            <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`}>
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
