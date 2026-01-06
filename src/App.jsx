import React, { useEffect, useState } from 'react'
import Home from './pages/Home';
import {Routes, Route, useLocation, Navigate} from 'react-router-dom'
import About from "./pages/About";
import Contact from "./pages/Contact";
import Faculty from './pages/Faculty';
import Courses from './pages/Courses';
import { Scroll , ArrowUp } from 'lucide-react';
import CourseDetailPage from './pages/CourseDetailPage';
import CourseDetailPageHome from './pages/CourseDetailPageHome';




const ProtectedRoute = ({children}) => {
  const location = useLocation();
  const isAthenticated = () => {
    const token = localStorage.getItem('token');
    return Boolean(token);
  };
  if(!isAthenticated()) {
    return <Navigate to="/" state={{from : location}} replace />;
  }
  return children;
};

// const ScrollToTopOnRouteChange = () => {
//   const location = useLocation();

//   useEffect(() => {
//     window.scrollTo({ top: 0, left: 0, behavior: "auto"});
//   }, [location]);
// };

const ScrollToTopOnRouteChange = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto"});
  }, [location]);

  return null;
};


 
const ScrollTopButton = ({ threshold = 200, showOnMount = false}) => {
  const [visible, setVisible] =useState(!!showOnMount);
   
  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold]);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth"});
};
  if(!visible) return null;

  return (
    <button onClick={scrollToTop} className={"fixed right-6 bottom-6 z-50 p-2 rounded-full focus:outline-none  focus:ring-sky-300" + 
      "backdrop-blur-sm border-white/20 shadow-lg cursor-pointer transition-transform "
    } >
<ArrowUp className="w-6 h-6 text-sky-600 drop-shadow-sm" />
    </button>
  )
}

// const App = () => {
//   return (

//    <>
//    <ScrollToTopOnRouteChange />

//    <Routes>
// <Route path="/" element={<Home/>}/>
// <Route path='/about' element={<About/>} />
// <Route path='/contact' element={<Contact/>} />
// <Route path='/faculty' element={<Faculty/>} />
// <Route path='/courses' element={<Courses/>} />


 



// <Route path='/courses' element={<ProtectedRoute>
//    <CourseDetailPageHome/>
// </ProtectedRoute>} />

// <Route path='/courses/:id' element={<ProtectedRoute>
//    <CourseDetailPage/>
// </ProtectedRoute>} />

//    </Routes>

 


//    <ScrollTopButton threshold={250} />
//    </>

  //  <>

      // <ScrollToTopOnRouteChange />

    //   <Routes>
    //     {/* Public Routes */}
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/contact" element={<Contact />} />
    //     <Route path="/faculty" element={<Faculty />} />

    //     {/* Courses */}
    //     <Route path="/courses" element={<Courses />} />

    //     {/* Protected Routes */}
    //     <Route
    //       path="/courses/home"
    //       element={
    //         <ProtectedRoute>
    //           <CourseDetailPageHome />
    //         </ProtectedRoute>
    //       }
    //     />

    //     {/* <Route
    //       path="/courses/:id"
    //       element={
    //         <ProtectedRoute>
    //           <CourseDetailPage />
    //         </ProtectedRoute>
    //       }
    //     />
    //   </Routes> */}

    //   <Route path="/courses/:id" element={<CourseDetailPage />} />


    //   <ScrollTopButton threshold={250} />
    // </>


//   )
// }

// export default App

const App = () => {
  return (
    <>
      <ScrollToTopOnRouteChange />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faculty" element={<Faculty />} />

        {/* Courses */}
        <Route path="/courses" element={<Courses />} />

        {/* Course Detail (NO ProtectedRoute) */}
        <Route path="/courses/:id" element={<CourseDetailPage />} />
      </Routes>

      <ScrollTopButton threshold={250} />
    </>
  );
};

export default App;
