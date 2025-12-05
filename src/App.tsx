import React, { useState, useRef } from 'react';
import { Heart, Lock, User, Sparkles, Volume2, VolumeX, ArrowRight, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Giả lập Backend / Database ---
const MOCK_DB = {
  user: "Linh",
  pass: "03022005"
};

// --- Tài nguyên Âm thanh ---
const AUDIO_BG = "https://cdn.pixabay.com/download/audio/2022/10/05/audio_6861d82136.mp3?filename=piano-moment-116568.mp3";
const AUDIO_SUCCESS = "https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c153e2.mp3?filename=success-1-6297.mp3";

// --- ĐỊNH NGHĨA KIỂU DỮ LIỆU (TYPESCRIPT) - PHẦN QUAN TRỌNG ĐỂ HẾT LỖI ĐỎ ---
interface LoginProps {
  onLoginSuccess: () => void;
}

interface ConfessionProps {
  onAccept: () => void;
}

// --- Component: Hạt nền (Particles/Hearts) ---
const FloatingHearts = () => {
  const hearts = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 10 + Math.random() * 10,
    size: 10 + Math.random() * 20,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.8, 0],
            rotate: [0, 45, -45, 0] 
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          className="absolute text-pink-300/30 blur-[1px]"
          style={{ fontSize: heart.size }}
        >
          <Heart fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

// --- Component: Form Đăng Nhập ---
const LoginForm: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Thêm kiểu React.FormEvent cho biến e
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (username.toLowerCase() === MOCK_DB.user.toLowerCase() && password === MOCK_DB.pass) {
        onLoginSuccess();
      } else {
        setError('Sai tên hoặc mật khẩu rồi mi!');
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl z-10 relative"
    >
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-tr from-pink-400 to-purple-500 rounded-full mx-auto flex items-center justify-center shadow-lg mb-4">
          <Heart className="w-10 h-10 text-white animate-pulse" fill="white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Có thư cho linh nè</h2>
        <p className="text-pink-100/80">Nhập mật khẩu bí mật nhưng ngươi biết đó</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-2">
          <label className="text-white text-sm font-medium ml-1">Tên của ngươi nma là tên ta hay gọi cơ</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300 w-5 h-5" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              placeholder="Nhập tên..."
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-white text-sm font-medium ml-1">Ngày sinh nhật (Mật khẩu)</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300 w-5 h-5" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              placeholder="ddmmyyyy"
            />
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-300 text-sm text-center bg-red-900/20 py-2 rounded-lg border border-red-500/20"
          >
            {error}
          </motion.p>
        )}

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-2 group"
        >
          {loading ? (
            <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            <>
              UnlockMyLetter <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

// --- Component: Màn hình Tỏ Tình ---
const ConfessionScene: React.FC<ConfessionProps> = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hoverCount, setHoverCount] = useState(0);

  const handleNoHover = () => {
    const maxW = window.innerWidth * 0.6;
    const maxH = window.innerHeight * 0.6;
    
    const x = Math.random() * maxW - maxW / 2;
    const y = Math.random() * maxH - maxH / 2;
    
    setNoButtonPos({ x, y });
    setHoverCount(prev => prev + 1);
  };

  const getNoButtonText = () => {
    if (hoverCount === 0) return "Không nha";
    if (hoverCount < 3) return "Sao bấm khó thế?";
    if (hoverCount < 6) return "Đừng mà...";
    return "Thôi đồng ý đi!";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center z-10 w-full max-w-4xl px-4 h-screen py-10"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-4 relative shrink-0"
      >
        <div className="absolute inset-0 bg-pink-500 blur-[50px] opacity-40 rounded-full"></div>
        <img 
          src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2Q1NDVjNjY4MzFkYzQyODQ4ODk4ODg1NjQ4MjFkYzQ4ODQ4ODk4OCZlcD12MV9pbnRlcm5hbF9naWZzX2dpZklkJmN0PWc/26FLdmIp6wJr91JAI/giphy.gif"
          alt="Cute cat"
          className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-2xl shadow-2xl border-4 border-white/50 relative z-10"
        />
      </motion.div>

      <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-300 mb-6 drop-shadow-sm leading-tight shrink-0">
        Linh à, Bống nhớ lynnn!!
      </h1>
      
      {/* Khu vực thư tâm sự - Đã fix lỗi hiển thị */}
      <div className="w-full bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/10 shadow-inner max-h-[40vh] overflow-y-auto text-left custom-scrollbar">
        <p className="text-base md:text-lg text-white/90 leading-relaxed font-medium whitespace-pre-line">
          ... Hennuuu Linh thật thật là lâuu rồi nhỉ, để bống nghĩ thì Bống cũng biết Linh được 7 năm rồi hehe. Lần đầu được tiếp xúc với mi là lần nói chuyện trong box chat của quân đoàn hee, rồii xong rồi rủ chơi gamee rồi từ từ rồi chơi thân chơi chung với nhau rồi lúc đó chơi với gà này với gấu nàyy 4 đứa chắc là thân nhau nhất trong quân đoàn rồi. 
          <br/><br/>
          Rồi cái từ lúc nào Bống cũng không biết nữa cảm giác như bống thích Linh rồi và thật sự là Bống thích Linh lắm ý, nhưng bống không có đủ dũng khí để một lần nói ra những lời trong lòng của mình với mi. Rồi cái cũng đến ngày mi ôn thi thpt rồi lúc ý mi nghỉ game một thời giann dài ơi là dài ý, Bống nhớ là cũng thời điểm đó Bống đã nói ra câu hỏi mà Bống muốn hỏi Linh từ trong lòng bống, ta nhớ ta nói là "Linh ơi trong quãng thời gian qua linh có cảm giác gì với Bống không?" Mặc dù Bống đã biết đã đoán câu trả lời của linh rồi hehe. Linh trả lời lại bống một từ xúc tích lắm ý là "Không" lúc đấy Bống đơ người một lúc luôn mà hehe. 
          <br/><br/>
          Cái từ lúc đó Bống đã ít nhắn tin với Linh rồi giờ lại càng ít hơn, rồi từ lúc đó đến giờ ta nhớ ngươi lắm, có những lúc ta nhớ ngươi mà ta chỉ giám nhắn gọi là spam đii những buổi tối ta chúc mi ngủ ngon. Nhưng Bống cảm thấy lúc đấy Bống chỉ đang làm phiền Linh thôi rồi cái Bống không giám nhắn cho Linh nữa nhưng lại càng như vậy ta càng thấy nhớ mi à ngươi còn nhớ lúc mà ngươi nhắn với ta qua ghi chú không, thấy Linh nhắn như vậy Bống vui lắm ý hmm thật sự là ta rất rất nhớ giọng ngươi. 
          <br/><br/>
          Linh biết gì không ta viết những lời này không phải để cho Linh cảm thấy thương hại Bống hay là Bống muốn Linh cho Bống một cơ hội hay gì, mà là ta muốn nói ra những lời trong lòng mình cho người mà Bống thích trong xuất quãng thời gian qua biết thôi. Bống biết là mình không là cáii chi để Linh quan tâm hay được phép quan tâm ngươi gì nma ta chỉ muốn ngươi nhớ là đã 7 năm rồi Bống vẫn thích Linh nên hiện tại Bống vẫn luôn muốn nói chuyện với Linh và ta sẽ ở đây chờ ngươii nha.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-center w-full relative shrink-0">
        <button
          onClick={onAccept}
          className="bg-white text-pink-600 px-10 py-3 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.5)] hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] hover:scale-105 transition-all duration-300 z-20 whitespace-nowrap w-full md:w-auto"
        >
          Đồng ý luôn ❤️
        </button>

        <motion.button
          animate={{ x: noButtonPos.x, y: noButtonPos.y }}
          onMouseEnter={handleNoHover}
          onClick={handleNoHover}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-black/30 backdrop-blur-md border border-white/10 text-white/50 px-8 py-3 rounded-full font-medium hover:bg-black/50 transition-colors z-20 absolute md:static whitespace-nowrap w-full md:w-auto"
        >
          {getNoButtonText()}
        </motion.button>
      </div>
    </motion.div>
  );
};

// --- Component: Màn hình Thành Công ---
const SuccessScene = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center z-10 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl max-w-3xl w-full mx-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="mb-6 inline-block"
      >
        <Sparkles className="w-20 h-20 text-yellow-300" />
      </motion.div>

      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
        Yayy! nhà ngươi đồng ý rồi! 🎉
      </h1>

      <p className="text-xl text-pink-100 mb-8">
        heheee hợp lý hêmm nàooo
      </p>

      <motion.a
        href="https://m.me/UyVuOne"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-3 bg-[#0084FF] hover:bg-[#0078e6] text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg mb-8 transition-colors cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
        Ấn vào đây đi đi màaa!!
      </motion.a>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
         <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExODQ4ODk4ODg1NjQ4MjFkYzQ4ODQ4ODk4ODg1NjQ4MjFkYzQ4ODQ4ODk4OCZlcD12MV9pbnRlcm5hbF9naWZzX2dpZklkJmN0PWc/MDJ9IbxxvDUQM/giphy.gif" className="rounded-xl shadow-lg w-full h-32 object-cover" alt="Happy 1"/>
         <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExODQ4ODk4ODg1NjQ4MjFkYzQ4ODQ4ODk4ODg1NjQ4MjFkYzQ4ODQ4ODk4OCZlcD12MV9pbnRlcm5hbF9naWZzX2dpZklkJmN0PWc/T86i6yDyOYz7J6AkdT/giphy.gif" className="rounded-xl shadow-lg w-full h-32 object-cover" alt="Happy 2"/>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---
export default function App() {
  const [step, setStep] = useState<'login' | 'confession' | 'success'>('login');
  const [audioPlaying, setAudioPlaying] = useState(false);
  
  const bgMusicRef = useRef<HTMLAudioElement>(null);
  const successSfxRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (bgMusicRef.current) {
      if (audioPlaying) {
        bgMusicRef.current.pause();
      } else {
        bgMusicRef.current.play().catch(e => console.log("Audio autoplay blocked", e));
      }
      setAudioPlaying(!audioPlaying);
    }
  };

  const handleLoginSuccess = () => {
    setStep('confession');
    if (bgMusicRef.current && !audioPlaying) {
      bgMusicRef.current.play().catch(e => console.log("Audio autoplay blocked", e));
      setAudioPlaying(true);
    }
  };

  const handleAccept = () => {
    if (successSfxRef.current) {
      successSfxRef.current.volume = 1.0;
      successSfxRef.current.play().catch(e => console.log("SFX blocked", e));
    }
    setStep('success');
  };

  const variants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden font-sans selection:bg-pink-500 selection:text-white">
      {/* Background Elements */}
      <FloatingHearts />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none"></div>

      {/* Music Control & Sources */}
      <button 
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full text-white transition-all border border-white/10 hover:scale-110 active:scale-95"
        title={audioPlaying ? "Tắt nhạc" : "Bật nhạc"}
      >
        {audioPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Hidden Audio Elements */}
      <audio ref={bgMusicRef} loop src={AUDIO_BG} />
      <audio ref={successSfxRef} src={AUDIO_SUCCESS} />

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {step === 'login' && (
          <motion.div
            key="login"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center px-4"
          >
            <LoginForm onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        )}

        {step === 'confession' && (
          <motion.div
            key="confession"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center"
          >
            <ConfessionScene onAccept={handleAccept} />
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center px-4"
          >
            <SuccessScene />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="fixed bottom-4 text-white/20 text-xs text-center w-full">
        Made by Bống  ❤️ for Linh cutes1thegioi 
      </div>
    </div>
  );
}