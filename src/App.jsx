import React, { useState } from 'react';
import { 
  Coffee, 
  User, 
  MapPin, 
  Star, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Home, 
  Search, 
  ShoppingBag, 
  Heart,
  Eye,
  EyeOff,
  CheckCircle2,
  Bell
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('inicio'); // inicio, detalle, registro
  const [selectedSize, setSelectedSize] = useState('M');
  const [showPassword, setShowPassword] = useState(false);

  // Colores de marca
  const colors = {
    primary: '#3d2b1f', // Marrón oscuro S&C
    accent: '#e87722',  // Naranja S&C
    bg: '#fdfaf5',      // Crema claro
    text: '#2d1e16'
  };

  // --- COMPONENTES DE PANTALLA ---

  const Header = ({ title, showBack }) => (
    <div className="flex items-center justify-between p-4 bg-white border-b sticky top-0 z-10">
      {showBack ? (
        <button onClick={() => setView('inicio')} className="p-1">
          <ChevronLeft size={24} />
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center text-white font-bold">CR</div>
          <div>
            <p className="text-xs text-gray-500">Hola, Carlos</p>
            <div className="flex items-center text-[10px] text-amber-800 font-medium">
              <MapPin size={10} className="mr-1" /> San Marino, GYE
            </div>
          </div>
        </div>
      )}
      <h1 className="font-bold text-lg">{title}</h1>
      <div className="relative">
        <Bell size={20} />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
      </div>
    </div>
  );

  const Navbar = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 pb-6 max-w-md mx-auto">
      <button onClick={() => setView('inicio')} className={`flex flex-col items-center ${view === 'inicio' ? 'text-orange-600' : 'text-gray-400'}`}>
        <Home size={20} />
        <span className="text-[10px] mt-1 font-medium">Inicio</span>
      </button>
      <button className="flex flex-col items-center text-gray-400">
        <Search size={20} />
        <span className="text-[10px] mt-1">Menú</span>
      </button>
      <button className="flex flex-col items-center text-gray-400">
        <ShoppingBag size={20} />
        <span className="text-[10px] mt-1">Pedidos</span>
      </button>
      <button onClick={() => setView('registro')} className={`flex flex-col items-center ${view === 'registro' ? 'text-orange-600' : 'text-gray-400'}`}>
        <User size={20} />
        <span className="text-[10px] mt-1">Perfil</span>
      </button>
    </div>
  );

  // --- VISTAS ---

  const InicioView = () => (
    <div className="pb-24 animate-in fade-in duration-300">
      <Header title="Sweet & Coffee" />
      
      {/* Zona 1: Loyalty Card */}
      <div className="p-4">
        <div className="bg-[#3d2b1f] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <div className="absolute right-[-20px] top-[-20px] opacity-10">
            <Coffee size={120} />
          </div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-amber-200 text-xs uppercase tracking-wider font-bold">Programa de Lealtad</p>
              <h2 className="text-2xl font-bold mt-1">150 Granos</h2>
            </div>
            <div className="bg-orange-500 p-2 rounded-lg">
              <Star fill="white" size={20} />
            </div>
          </div>
          <div className="w-full bg-white/20 h-2 rounded-full mb-2">
            <div className="bg-orange-500 h-2 rounded-full w-3/4"></div>
          </div>
          <p className="text-[10px] text-amber-100 italic">Te faltan 50 granos para tu próximo café gratis</p>
        </div>
      </div>

      {/* Zona 2: Quick Action */}
      <div className="px-4 mb-6">
        <button 
          onClick={() => setView('detalle')}
          className="w-full bg-[#e87722] hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <Coffee size={20} />
          ORDENAR Y RECOGER
        </button>
      </div>

      {/* Zona 3: Favoritos */}
      <div className="px-4 mb-6">
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-bold text-lg text-gray-800">Mis Favoritos</h3>
          <button className="text-orange-600 text-xs font-bold">Ver todos</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {[
            { name: 'Caramel Macchiato', price: '$3.85', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&h=200&fit=crop' },
            { name: 'Frappé de Oreo', price: '$4.25', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=200&fit=crop' },
            { name: 'Mocaccino', price: '$3.50', img: 'https://images.unsplash.com/photo-1544787210-2213d84ad96b?w=200&h=200&fit=crop' }
          ].map((item, i) => (
            <div key={i} className="min-w-[140px] bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
              <img src={item.img} alt={item.name} className="w-24 h-24 rounded-lg object-cover mb-2 shadow-sm" />
              <p className="font-bold text-xs text-center line-clamp-1">{item.name}</p>
              <p className="text-orange-600 font-bold text-sm mt-1">{item.price}</p>
              <button className="mt-2 w-full bg-amber-50 text-amber-900 py-1 rounded-lg text-[10px] font-bold border border-amber-100">Repetir</button>
            </div>
          ))}
        </div>
      </div>

      {/* Zona 4: Promo */}
      <div className="px-4">
        <h3 className="font-bold text-lg mb-3">Lo nuevo</h3>
        <div className="bg-amber-100 rounded-2xl p-4 flex gap-4 items-center">
          <div className="flex-1">
            <h4 className="font-bold text-amber-900">Sweet Moments</h4>
            <p className="text-xs text-amber-800 mt-1">Prueba nuestra nueva torta de zanahoria con frosting de queso crema.</p>
            <button className="mt-2 bg-amber-900 text-white text-[10px] px-3 py-1.5 rounded-full font-bold">Ver más</button>
          </div>
          <div className="w-24 h-24 bg-white rounded-xl shadow-inner flex items-center justify-center p-2">
            <img src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=150&h=150&fit=crop" className="rounded-lg" alt="Promo" />
          </div>
        </div>
      </div>
      <Navbar />
    </div>
  );

  const DetalleView = () => (
    <div className="pb-24 animate-in slide-in-from-right duration-300">
      <Header title="Detalle" showBack={true} />
      
      {/* Zona 1: Imagen Producto */}
      <div className="relative h-64 w-full bg-amber-50">
        <img 
          src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=600&fit=crop" 
          alt="Caramel Macchiato" 
          className="w-full h-full object-cover"
        />
        <button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full shadow-md">
          <Heart size={20} className="text-gray-600" />
        </button>
      </div>

      {/* Zona 2: Info Básica */}
      <div className="p-4 bg-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Caramel Macchiato</h2>
            <p className="text-sm text-gray-500 mt-1">Expresso con leche vaporizada y un toque dulce de caramelo artesanal.</p>
          </div>
          <p className="text-2xl font-bold text-orange-600">$3.85</p>
        </div>
      </div>

      {/* Zona 3: Selección de Tamaño */}
      <div className="p-4">
        <p className="font-bold text-sm mb-3">Elige el tamaño:</p>
        <div className="flex gap-4">
          {['S', 'M', 'L'].map(size => (
            <button 
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${selectedSize === size ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100 bg-gray-50 text-gray-400'}`}
            >
              {size === 'S' ? 'Pequeño' : size === 'M' ? 'Mediano' : 'Grande'}
            </button>
          ))}
        </div>
      </div>

      {/* Zona 4: Personalización */}
      <div className="p-4 border-t">
        <p className="font-bold text-sm mb-3">Personaliza tu bebida:</p>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-sm font-medium">Tipo de Leche</span>
            <select className="bg-transparent text-sm font-bold text-orange-600 outline-none">
              <option>Entera</option>
              <option>Descremada</option>
              <option>De Avena (+ $0.50)</option>
              <option>De Almendras (+ $0.50)</option>
            </select>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-sm font-medium">Endulzante</span>
            <select className="bg-transparent text-sm font-bold text-orange-600 outline-none">
              <option>Azúcar Blanca</option>
              <option>Azúcar Morena</option>
              <option>Stevia</option>
              <option>Sin azúcar</option>
            </select>
          </div>
        </div>
      </div>

      {/* Zona 5: Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t flex items-center gap-4 max-w-md mx-auto">
        <div className="flex items-center bg-gray-100 rounded-xl p-1">
          <button className="p-2 text-gray-500"><Minus size={18} /></button>
          <span className="px-4 font-bold">1</span>
          <button className="p-2 text-orange-600"><Plus size={18} /></button>
        </div>
        <button 
          onClick={() => setView('inicio')}
          className="flex-1 bg-[#e87722] text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform"
        >
          AÑADIR AL PEDIDO
        </button>
      </div>
    </div>
  );

  const RegistroView = () => (
    <div className="min-h-screen bg-[#fdfaf5] p-6 animate-in slide-in-from-bottom duration-300">
      <button onClick={() => setView('inicio')} className="p-2 mb-4">
        <ChevronLeft size={24} />
      </button>

      {/* Zona 1: Logo / Intro */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-[#3d2b1f] rounded-3xl mx-auto flex items-center justify-center text-white mb-4 shadow-lg">
          <Coffee size={40} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Crea tu cuenta</h2>
        <p className="text-gray-500 text-sm mt-1">Únete y empieza a ganar beneficios exclusivos.</p>
      </div>

      {/* Zona 2: Social Login */}
      <div className="space-y-3 mb-8">
        <button className="w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl bg-white font-medium hover:bg-gray-50 transition-colors">
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="google" />
          Registrarse con Google
        </button>
        <button className="w-full flex items-center justify-center gap-3 py-3 bg-blue-600 text-white border border-blue-600 rounded-xl font-medium hover:bg-blue-700 transition-colors">
          <span className="font-bold">f</span>
          Registrarse con Facebook
        </button>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-[1px] bg-gray-200"></div>
        <span className="text-xs text-gray-400">o usa tu correo</span>
        <div className="flex-1 h-[1px] bg-gray-200"></div>
      </div>

      {/* Zona 3: Inputs */}
      <div className="space-y-4 mb-8">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 ml-1">Nombre Completo</label>
          <input 
            type="text" 
            placeholder="Ej: Carlos Ruiz" 
            className="w-full p-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-orange-500 transition-colors"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 ml-1">Correo Electrónico</label>
          <input 
            type="email" 
            placeholder="ejemplo@correo.com" 
            className="w-full p-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-orange-500 transition-colors"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 ml-1">Contraseña</label>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Min. 8 caracteres" 
              className="w-full p-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-orange-500 transition-colors"
            />
            <button 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div className="flex items-start gap-2 pt-2">
          <CheckCircle2 size={16} className="text-orange-500 mt-0.5 shrink-0" />
          <p className="text-[10px] text-gray-500 leading-relaxed">
            Acepto los términos, condiciones y el tratamiento de mis datos personales para fines comerciales y de lealtad.
          </p>
        </div>
      </div>

      {/* Zona 4: Button */}
      <button 
        onClick={() => setView('inicio')}
        className="w-full bg-[#3d2b1f] text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform"
      >
        COMENZAR MI EXPERIENCIA
      </button>

      <p className="text-center text-sm mt-6 text-gray-500">
        ¿Ya eres miembro? <span className="text-orange-600 font-bold cursor-pointer">Inicia Sesión</span>
      </p>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-0 md:p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-md bg-[#fdfaf5] min-h-screen md:min-h-[812px] md:rounded-[40px] md:border-[10px] border-gray-800 shadow-2xl relative overflow-hidden flex flex-col no-scrollbar">
        
        {/* Notch simulation */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-gray-800 rounded-b-3xl z-50"></div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto no-scrollbar pt-4 md:pt-0">
          {view === 'inicio' && <InicioView />}
          {view === 'detalle' && <DetalleView />}
          {view === 'registro' && <RegistroView />}
        </div>
      </div>

      {/* Floating Info Panel (For the lab exercise) */}
      <div className="hidden lg:block fixed left-8 top-1/2 -translate-y-1/2 w-80 bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
        <h3 className="font-bold text-amber-900 mb-4 border-b pb-2">Información de Zonas</h3>
        <div className="space-y-4 text-xs">
          <div>
            <span className="inline-block w-5 h-5 bg-orange-100 text-orange-600 rounded text-center font-bold mr-2">1</span>
            <strong>Fidelización:</strong> Gamificación con progreso de "Granos" para fomentar recurrencia.
          </div>
          <div>
            <span className="inline-block w-5 h-5 bg-orange-100 text-orange-600 rounded text-center font-bold mr-2">2</span>
            <strong>Quick-Action:</strong> Botón principal para pedidos anticipados (reduce filas).
          </div>
          <div>
            <span className="inline-block w-5 h-5 bg-orange-100 text-orange-600 rounded text-center font-bold mr-2">3</span>
            <strong>Personalización:</strong> Ajustes de ingredientes para satisfacer necesidades dietéticas.
          </div>
          <div>
            <span className="inline-block w-5 h-5 bg-orange-100 text-orange-600 rounded text-center font-bold mr-2">4</span>
            <strong>Social Login:</strong> Reducción de fricción técnica en el registro inicial.
          </div>
        </div>
        <p className="mt-6 text-[10px] text-gray-400 italic">Haz clic en el prototipo para navegar entre pantallas.</p>
      </div>
    </div>
  );
};

export default App;