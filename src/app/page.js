import Navbar from '../components/Navbar';
import CombinedIntro from '../components/CombinedIntro';
import CoreServices from '../components/CoreServices';
import OtherServices from '../components/OtherServices';
import Footer from '../components/Footer';

export default function Home() {
  return <><Navbar /><main><CombinedIntro /><CoreServices /><OtherServices /></main><Footer /></>;
}
