import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Academy from './pages/Academy';
import Learn from './pages/Learn';
import Article from './pages/Article';
import Insights from './pages/Insights';
import News from './pages/News';
import About from './pages/About';
function NotFound(){return <div className="wrap not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>Looks like this page is decentralized.</h1><p>The page you're looking for doesn't exist or may have moved.</p><a href="/" className="btn btn-primary">Return home</a></div>}
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="academy" element={<Academy/>}/><Route path="learn" element={<Learn/>}/><Route path="article/:id" element={<Article/>}/><Route path="insights" element={<Insights/>}/><Route path="news" element={<News/>}/><Route path="about" element={<About/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>}
