"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCard from "@/components/ui/CourseCard";
import SubjectCard from "@/components/ui/SubjectCard";
import { BookOpen, Loader2, Sparkles, Award, CheckCircle2, Trophy, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import { useParams } from "next/navigation";

const categoryDisplayNames: { [key: string]: string } = {
  'mathematics': 'Mathematics',
  'languages': 'Languages',
  'science': 'Science',
  'tech': 'Technology',
  'technology': 'Technology',
  'business': 'Business',
  'arts': 'Arts',
  'social-studies': 'Social Studies',
  'finance': 'Finance',
  'academic': 'Academic',
  'data-science': 'Data Science',
  'professional': 'Professional',
  'marketing': 'Marketing',
  'project-management': 'Project Management',
  'german': 'German',
  'spanish': 'Spanish',
  'french': 'French',
  'arabic': 'Arabic',
  'python': 'Python',
  'javascript': 'JavaScript',
  'web-dev': 'Web Development',
  'marketing-professional': 'Marketing',
  'business-professional': 'Business',
  'finance-professional': 'Finance',
  'project-mgmt': 'Project Management',
  'math-academic': 'Math',
  'science-academic': 'Science',
  'english-academic': 'English',
  'o-levels': 'O-Levels',
  'oa-level': 'OA-LEVEL',
};

const categoryDescriptions: { [key: string]: string } = {
  'mathematics': 'Master calculus, algebra, statistics, and advanced mathematical concepts',
  'languages': 'Master new languages including German, Spanish, French, Arabic, and more. Our comprehensive language programs are designed to help you achieve fluency through immersive learning experiences, native-speaking instructors, and culturally-rich curriculum. Whether for travel, career advancement, or personal growth, our courses provide the foundation for confident communication in your target language.',
  'science': 'Explore physics, chemistry, biology, and scientific research methodologies',
  'tech': 'Master programming, web development, data science, and cutting-edge technology. Our technology courses are designed by industry experts to provide hands-on experience with the latest tools and frameworks. From building responsive websites to developing machine learning models, our curriculum prepares you for real-world challenges in the tech industry.',
  'technology': 'Master programming, web development, data science, and cutting-edge technology. Our technology courses are designed by industry experts to provide hands-on experience with the latest tools and frameworks. From building responsive websites to developing machine learning models, our curriculum prepares you for real-world challenges in the tech industry.',
  'business': 'Develop skills in marketing, finance, management, and entrepreneurship',
  'arts': 'Express creativity through visual arts, music, design, and creative writing',
  'social-studies': 'Understand history, geography, politics, and social sciences',
  'finance': 'Master financial planning, investment strategies, and corporate finance',
  'academic': 'School and exam preparation including Math, Science, English, and O-Levels',
  'data-science': 'Learn Python, data analysis, machine learning, and statistical modeling',
  'professional': 'Career advancement courses for professional development',
  'marketing': 'Digital marketing, branding, advertising, and market research',
  'project-management': 'Learn PMP, Agile, Scrum, and effective project management',
  'german': 'Learn German language from beginner to advanced levels',
  'spanish': 'Master Spanish language skills for communication and culture',
  'french': 'Study French language and Francophone culture',
  'arabic': 'Learn Arabic language, reading, writing, and speaking',
  'python': 'Master Python programming for data science, web development, and automation',
  'javascript': 'Learn JavaScript for web development and interactive applications',
  'web-dev': 'Build modern websites with HTML, CSS, JavaScript, and frameworks',
  'marketing-professional': 'Digital marketing, branding, advertising, and market research',
  'business-professional': 'Business management, entrepreneurship, and corporate skills',
  'finance-professional': 'Financial planning, investment strategies, and corporate finance',
  'project-mgmt': 'Project management methodologies including PMP, Agile, and Scrum',
  'math-academic': 'School mathematics including algebra, calculus, and statistics',
  'science-academic': 'School science subjects including physics, chemistry, and biology',
  'english-academic': 'English language skills for academic writing and communication',
  'o-levels': 'O-Levels exam preparation for various subjects',
};

const categoryHeroData: Record<string, { badge: string; title: React.ReactNode; image: string; description: string }> = {
  'languages': {
    badge: 'Language Academy',
    title: (
      <>
        Master World Languages <br />
        <span className="text-golden">With Native Experts</span>
      </>
    ),
    image: '/images/LANGUAGES.jpg',
    description: 'Master new languages including German, Spanish, French, Arabic, and more.',
  },
  'oa-level': {
    badge: 'Cambridge & Edexcel Prep',
    title: (
      <>
        Excel in O & A Level <br />
        <span className="text-golden">Board Examinations</span>
      </>
    ),
    image: '/images/oa-level.jpg',
    description: 'Comprehensive preparation for O Level and A Level subjects including Math, Physics, Chemistry, and more.',
  },
  'o-levels': {
    badge: 'Cambridge & Edexcel Prep',
    title: (
      <>
        Excel in O & A Level <br />
        <span className="text-golden">Board Examinations</span>
      </>
    ),
    image: '/images/oa-level.jpg',
    description: 'Comprehensive preparation for O Level and A Level subjects including Math, Physics, Chemistry, and more.',
  },
  'oa-levels': {
    badge: 'Cambridge & Edexcel Prep',
    title: (
      <>
        Excel in O & A Level <br />
        <span className="text-golden">Board Examinations</span>
      </>
    ),
    image: '/images/oa-level.jpg',
    description: 'Comprehensive preparation for O Level and A Level subjects including Math, Physics, Chemistry, and more.',
  },
  'professional': {
    badge: 'Career Excellence',
    title: (
      <>
        Accelerate Growth with <br />
        <span className="text-golden">Professional Courses</span>
      </>
    ),
    image: '/images/professional cources.jpg',
    description: 'Develop high-demand professional skills in Marketing, Finance, Business Management, and more.',
  },
  'professional-courses': {
    badge: 'Career Excellence',
    title: (
      <>
        Accelerate Growth with <br />
        <span className="text-golden">Professional Courses</span>
      </>
    ),
    image: '/images/professional cources.jpg',
    description: 'Develop high-demand professional skills in Marketing, Finance, Business Management, and more.',
  },
  'technology': {
    badge: 'Tech & Engineering',
    title: (
      <>
        Master Cutting-Edge <br />
        <span className="text-golden">Technology & Software</span>
      </>
    ),
    image: '/images/technology.jpg',
    description: 'Master programming, web development, Python, data science, and cutting-edge technology.',
  },
  'tech': {
    badge: 'Tech & Engineering',
    title: (
      <>
        Master Cutting-Edge <br />
        <span className="text-golden">Technology & Software</span>
      </>
    ),
    image: '/images/technology.jpg',
    description: 'Master programming, web development, Python, data science, and cutting-edge technology.',
  },
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const displayName = categoryDisplayNames[slug] || slug;
  const description = categoryDescriptions[slug] || 'Explore courses in this category';

  const currentHero = categoryHeroData[slug] || {
    badge: `${displayName} Academy`,
    title: (
      <>
        Discover Excellence in <br />
        <span className="text-golden">{displayName}</span>
      </>
    ),
    image: '/images/technology.jpg',
    description: description,
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        // Filter courses by category
        const filtered = res.data.filter((course: any) => {
          const courseCategory = course.category?.toLowerCase().replace(/\s+/g, '-');
          const courseCategoryNormalized = course.category?.toLowerCase().replace(/\s+/g, '');
          const slugNormalized = slug.replace(/-/g, '');
          return courseCategory === slug || 
                 courseCategory === displayName ||
                 courseCategoryNormalized === slugNormalized ||
                 course.category === displayName;
        });
        setCourses(filtered);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [slug, displayName]);

  return (
    <main className="min-h-screen flex flex-col bg-primary-50 selection:bg-primary selection:text-white">
      <Navbar />

      {/* ── Hero Section with Video Background ── */}
      <section className="pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary-900 relative border-b border-primary-700">
        <video
          src="/video_f17a7e97501e.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/90" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* 50% Left Column: Heading & Details */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-golden/20 text-golden rounded-xl text-[10px] font-black uppercase tracking-widest mb-6 border border-golden/30"
              >
                <Sparkles className="w-4 h-4 text-golden" />
                <span>{currentHero.badge}</span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight"
              >
                {currentHero.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium"
              >
                {currentHero.description}
              </motion.p>
            </div>

            {/* 50% Right Column: Image (Compact Sized) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:flex justify-center lg:justify-end"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden border-4 border-white shadow-lg shadow-golden/10 w-full max-w-md h-80 transition-shadow duration-500">
                <img 
                  src={currentHero.image} 
                  alt={displayName} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-golden/5 mix-blend-overlay" />
              </div>

              {/* Floating Badge Card - Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -right-5 bg-white p-3 px-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 hover:shadow-2xl hover:border-golden/30 transition-all duration-300"
              >
                <div className="w-9 h-9 bg-golden/10 border border-golden/30 rounded-xl flex items-center justify-center shadow-sm">
                  <Award className="w-4 h-4 text-golden" />
                </div>
                <div>
                  <p className="text-gray-400 text-[8px] font-black uppercase tracking-widest">Quality Standard</p>
                  <p className="text-golden font-black text-xs">Verified Academy</p>
                </div>
              </motion.div>

              {/* Accent Glow */}
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-golden/10 rounded-full blur-2xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Subject Cards Section (for Languages) ── */}
      {slug === 'languages' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Language Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Master new languages with native speakers and certified instructors for academic and professional success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="English"
                description="Comprehensive English language preparation covering IGCSE, O-Level (1123), and A-Level (9093) syllabi. Develop advanced reading, writing, listening, and speaking skills with expert guidance on creative writing, textual analysis, and communication techniques. Perfect for academic excellence and IELTS preparation."
                code="1123 / 9093"
                index={0}
              />
              <SubjectCard
                title="German"
                description="Master German from A1 to C2 levels with native German instructors. Prepare for Goethe-Zertifikat, TestDaF, and DSH examinations for university admissions in Germany. Focus on grammar, vocabulary, conversation, and cultural understanding with immersive learning techniques."
                code="A1-C2 / Goethe"
                index={1}
              />
              <SubjectCard
                title="French"
                description="Learn French from beginner to advanced levels with certified instructors. Prepare for DELF/DALF examinations and TCF for academic and professional purposes. Develop proficiency in reading, writing, listening, and speaking with focus on French culture and communication."
                code="DELF / DALF"
                index={2}
              />
              <SubjectCard
                title="Spanish"
                description="Comprehensive Spanish language program from A1 to C2 levels. Prepare for DELE examinations for academic and professional recognition. Master grammar, vocabulary, and conversation skills with focus on Hispanic culture and real-world communication."
                code="DELE A1-C2"
                index={3}
              />
              <SubjectCard
                title="Arabic"
                description="Learn Modern Standard Arabic and regional dialects with native speakers. Perfect for academic studies, business communication, and cultural understanding. Develop reading, writing, and speaking skills with focus on Arabic script and grammar."
                code="MSA / Dialects"
                index={4}
              />
              <SubjectCard
                title="Urdu"
                description="Master Urdu language and literature with expert instructors. Covers Cambridge O-Level (3247) and A-Level (9686) syllabi including classical poetry, modern prose, and creative writing. Perfect for academic excellence and cultural appreciation."
                code="3247 / 9686"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Technology) ── */}
      {slug === 'technology' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Technology Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Master cutting-edge technology skills with industry experts for career advancement and innovation.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Python Programming"
                description="Master Python from fundamentals to advanced concepts including data structures, algorithms, and object-oriented programming. Learn Django and Flask for web development, NumPy and Pandas for data science, and automation techniques. Perfect for beginners and experienced developers."
                code="Python / Django"
                index={0}
              />
              <SubjectCard
                title="JavaScript & Web Development"
                description="Comprehensive full-stack web development with JavaScript, React, Node.js, and modern frameworks. Master HTML5, CSS3, ES6+, TypeScript, and build responsive web applications. Learn database integration, API development, and deployment strategies."
                code="JS / React / Node"
                index={1}
              />
              <SubjectCard
                title="Data Science & Machine Learning"
                description="Learn data analysis, visualization, and machine learning with Python. Master statistical analysis, predictive modeling, deep learning with TensorFlow/PyTorch, and big data processing. Perfect for data-driven careers and AI applications."
                code="ML / AI / Data"
                index={2}
              />
              <SubjectCard
                title="Mobile App Development"
                description="Build native and cross-platform mobile applications with React Native, Flutter, and Swift. Learn iOS and Android development, UI/UX design principles, app store deployment, and monetization strategies. Create real-world mobile solutions."
                code="iOS / Android"
                index={3}
              />
              <SubjectCard
                title="Cloud Computing & DevOps"
                description="Master cloud platforms (AWS, Azure, GCP), containerization with Docker, orchestration with Kubernetes, and CI/CD pipelines. Learn infrastructure as code, serverless architecture, and cloud security for scalable deployments."
                code="AWS / Azure / GCP"
                index={4}
              />
              <SubjectCard
                title="Cybersecurity"
                description="Learn ethical hacking, network security, penetration testing, and cybersecurity best practices. Master threat analysis, security auditing, incident response, and compliance standards. Prepare for CompTIA Security+, CEH, and CISSP certifications."
                code="Security / CEH"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Professional) ── */}
      {slug === 'professional' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Professional Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Develop business and professional skills for career growth and leadership excellence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Digital Marketing"
                description="Master digital marketing strategies including SEO, SEM, social media marketing, content marketing, email campaigns, and analytics. Learn Google Ads, Facebook Ads, marketing automation, and conversion optimization for business growth."
                code="SEO / SEM / Social"
                index={0}
              />
              <SubjectCard
                title="Business Management"
                description="Comprehensive business management covering strategic planning, operations management, organizational behavior, and leadership skills. Learn decision-making frameworks, team management, project execution, and business process optimization."
                code="MBA / Strategy"
                index={1}
              />
              <SubjectCard
                title="Financial Management"
                description="Master financial analysis, budgeting, investment strategies, risk management, and financial reporting. Learn corporate finance, portfolio management, financial modeling, and regulatory compliance for financial leadership roles."
                code="Finance / CFA"
                index={2}
              />
              <SubjectCard
                title="Project Management"
                description="Learn project management methodologies including Agile, Scrum, Waterfall, and Lean. Master project planning, resource allocation, risk management, stakeholder communication, and quality control. Prepare for PMP and Prince2 certifications."
                code="PMP / Agile"
                index={3}
              />
              <SubjectCard
                title="Human Resources"
                description="Comprehensive HR management covering recruitment, talent development, performance management, employee relations, and organizational culture. Learn HR analytics, compensation strategies, labor laws, and strategic workforce planning."
                code="HR / SHRM"
                index={4}
              />
              <SubjectCard
                title="Entrepreneurship"
                description="Learn startup fundamentals, business planning, market research, funding strategies, and growth hacking. Master lean startup methodology, product development, customer acquisition, and scaling strategies for successful entrepreneurship."
                code="Startup / Growth"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Mathematics) ── */}
      {slug === 'mathematics' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Mathematics Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Master mathematical concepts from algebra to calculus with expert guidance for academic excellence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Algebra & Equations"
                description="Master algebraic concepts including linear equations, quadratic equations, simultaneous equations, inequalities, and polynomial functions. Develop problem-solving skills and mathematical reasoning for academic success."
                code="Algebra / Equations"
                index={0}
              />
              <SubjectCard
                title="Calculus"
                description="Comprehensive calculus covering differentiation, integration, limits, and applications. Learn differential equations, optimization techniques, and mathematical modeling for advanced mathematics and engineering preparation."
                code="Calculus / Differentiation"
                index={1}
              />
              <SubjectCard
                title="Statistics & Probability"
                description="Master statistical analysis, probability theory, data interpretation, and hypothesis testing. Learn descriptive statistics, inferential statistics, and probability distributions for data-driven decision making."
                code="Statistics / Probability"
                index={2}
              />
              <SubjectCard
                title="Geometry & Trigonometry"
                description="Complete geometry and trigonometry covering Euclidean geometry, coordinate geometry, trigonometric functions, identities, and applications. Master spatial reasoning and geometric problem-solving techniques."
                code="Geometry / Trigonometry"
                index={3}
              />
              <SubjectCard
                title="Linear Algebra"
                description="Study vectors, matrices, linear transformations, and systems of linear equations. Master eigenvalues, eigenvectors, and matrix operations for advanced mathematics and engineering applications."
                code="Linear Algebra / Matrices"
                index={4}
              />
              <SubjectCard
                title="Number Theory"
                description="Explore number theory concepts including divisibility, prime numbers, modular arithmetic, and Diophantine equations. Develop mathematical proof techniques and number-theoretic reasoning."
                code="Number Theory / Primes"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Science) ── */}
      {slug === 'science' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Science Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Explore scientific disciplines with hands-on learning and expert instruction for academic excellence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Physics"
                description="Master physics concepts from mechanics to modern physics. Covers motion, forces, energy, waves, electricity, magnetism, and quantum mechanics. Includes practical experiments and problem-solving techniques."
                code="Mechanics / Waves"
                index={0}
              />
              <SubjectCard
                title="Chemistry"
                description="Comprehensive chemistry covering atomic structure, chemical bonding, reactions, organic chemistry, and physical chemistry. Learn laboratory techniques, chemical analysis, and theoretical concepts."
                code="Organic / Physical"
                index={1}
              />
              <SubjectCard
                title="Biology"
                description="Complete biology curriculum covering cells, genetics, ecology, human physiology, and evolution. Learn laboratory skills, biological research methods, and ecological systems analysis."
                code="Genetics / Ecology"
                index={2}
              />
              <SubjectCard
                title="Environmental Science"
                description="Study environmental systems, ecology, climate change, and sustainability. Learn about ecosystems, biodiversity, pollution, and environmental conservation strategies."
                code="Ecology / Climate"
                index={3}
              />
              <SubjectCard
                title="Earth Science"
                description="Explore geology, meteorology, oceanography, and astronomy. Learn about Earth's structure, weather patterns, ocean systems, and celestial phenomena."
                code="Geology / Astronomy"
                index={4}
              />
              <SubjectCard
                title="Scientific Research Methods"
                description="Master scientific methodology, experimental design, data analysis, and research ethics. Learn to conduct experiments, analyze results, and communicate scientific findings effectively."
                code="Research / Analysis"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Business) ── */}
      {slug === 'business' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Business Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Develop essential business skills for entrepreneurship and corporate success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Accounting"
                description="Master financial accounting, managerial accounting, and financial statement analysis. Learn double-entry bookkeeping, cost accounting, budgeting, and financial reporting for business decision-making."
                code="Financial / Managerial"
                index={0}
              />
              <SubjectCard
                title="Economics"
                description="Comprehensive economics covering microeconomics, macroeconomics, and international trade. Learn supply and demand, market structures, fiscal policy, monetary policy, and economic indicators."
                code="Micro / Macro"
                index={1}
              />
              <SubjectCard
                title="Business Studies"
                description="Complete business studies covering management, marketing, operations, and strategy. Learn business organization, decision-making, market analysis, and competitive strategy."
                code="Management / Strategy"
                index={2}
              />
              <SubjectCard
                title="Finance"
                description="Master corporate finance, investment analysis, and financial markets. Learn capital budgeting, risk management, portfolio theory, and financial derivatives for investment decisions."
                code="Corporate / Investment"
                index={3}
              />
              <SubjectCard
                title="Marketing"
                description="Comprehensive marketing covering digital marketing, brand management, market research, and consumer behavior. Learn marketing strategy, advertising, sales management, and customer relationship management."
                code="Digital / Brand"
                index={4}
              />
              <SubjectCard
                title="Entrepreneurship"
                description="Learn startup fundamentals, business planning, venture capital, and growth strategies. Master lean startup methodology, business model canvas, funding strategies, and scaling techniques."
                code="Startup / Venture"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Academic) ── */}
      {slug === 'academic' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Academic Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive academic preparation for school and examination success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Mathematics"
                description="Complete mathematics curriculum from algebra to calculus. Covers O-Level (4024) and A-Level (9709) syllabi with focus on problem-solving, past paper practice, and examiner tips for achieving top grades."
                code="4024 / 9709"
                index={0}
              />
              <SubjectCard
                title="Science"
                description="Comprehensive science covering physics, chemistry, and biology. Includes laboratory skills, theoretical concepts, and practical applications for academic excellence and examination preparation."
                code="Physics / Chem / Bio"
                index={1}
              />
              <SubjectCard
                title="English"
                description="Master English language skills including reading comprehension, writing techniques, and critical analysis. Prepare for O-Level (1123) and A-Level (9093) with expert guidance on creative writing and textual analysis."
                code="1123 / 9093"
                index={2}
              />
              <SubjectCard
                title="O-Levels Preparation"
                description="Comprehensive O-Level preparation across multiple subjects. Learn examination techniques, past paper mastery, and time management strategies for achieving excellent grades in Cambridge O-Level examinations."
                code="O-Levels / Cambridge"
                index={3}
              />
              <SubjectCard
                title="Study Skills"
                description="Develop effective study techniques, time management, note-taking skills, and exam preparation strategies. Learn memory techniques, concentration methods, and academic planning for success."
                code="Study / Exam Prep"
                index={4}
              />
              <SubjectCard
                title="Academic Writing"
                description="Master academic writing skills including essay structure, research methods, citation styles, and critical analysis. Learn to write compelling academic papers, reports, and theses."
                code="Writing / Research"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Data Science) ── */}
      {slug === 'data-science' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Data Science Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Master data analysis, machine learning, and statistical modeling for data-driven careers.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="Python for Data Science"
                description="Master Python programming for data science including NumPy, Pandas, and data manipulation. Learn data cleaning, preprocessing, and analysis techniques for real-world datasets."
                code="Python / NumPy / Pandas"
                index={0}
              />
              <SubjectCard
                title="Machine Learning"
                description="Comprehensive machine learning covering supervised and unsupervised learning, model evaluation, and feature engineering. Learn scikit-learn, model selection, and hyperparameter tuning."
                code="ML / Scikit-learn"
                index={1}
              />
              <SubjectCard
                title="Data Visualization"
                description="Master data visualization using Matplotlib, Seaborn, and Tableau. Learn to create compelling charts, graphs, and dashboards for effective data communication and insights."
                code="Visualization / Tableau"
                index={2}
              />
              <SubjectCard
                title="Deep Learning"
                description="Learn neural networks, deep learning architectures, and TensorFlow/PyTorch. Master CNNs, RNNs, and transfer learning for image recognition, NLP, and advanced AI applications."
                code="Deep Learning / TensorFlow"
                index={3}
              />
              <SubjectCard
                title="Big Data Analytics"
                description="Study big data technologies including Hadoop, Spark, and distributed computing. Learn data engineering, ETL processes, and scalable data processing for large-scale analytics."
                code="Big Data / Spark"
                index={4}
              />
              <SubjectCard
                title="Statistical Analysis"
                description="Master statistical methods including hypothesis testing, regression analysis, and experimental design. Learn A/B testing, statistical significance, and data-driven decision making."
                code="Statistics / Analysis"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for Marketing) ── */}
      {slug === 'marketing' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our Marketing Courses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Master digital marketing strategies and techniques for business growth and brand success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="SEO & SEM"
                description="Master search engine optimization and search engine marketing. Learn keyword research, on-page SEO, link building, Google Ads, and performance tracking for improved search visibility."
                code="SEO / Google Ads"
                index={0}
              />
              <SubjectCard
                title="Social Media Marketing"
                description="Comprehensive social media marketing covering Facebook, Instagram, LinkedIn, and Twitter. Learn content strategy, community management, influencer marketing, and social analytics."
                code="Social / Content"
                index={1}
              />
              <SubjectCard
                title="Content Marketing"
                description="Master content strategy, copywriting, blogging, and video marketing. Learn content creation, distribution, SEO content, and audience engagement for brand building."
                code="Content / Copywriting"
                index={2}
              />
              <SubjectCard
                title="Email Marketing"
                description="Learn email marketing strategies, automation, list building, and campaign optimization. Master email design, segmentation, A/B testing, and deliverability for effective email campaigns."
                code="Email / Automation"
                index={3}
              />
              <SubjectCard
                title="Brand Management"
                description="Study brand strategy, positioning, identity, and brand equity. Learn brand development, brand communication, brand measurement, and brand management for long-term brand success."
                code="Brand / Strategy"
                index={4}
              />
              <SubjectCard
                title="Marketing Analytics"
                description="Master marketing analytics, data-driven marketing, and performance measurement. Learn KPI tracking, attribution modeling, marketing ROI, and data visualization for marketing decisions."
                code="Analytics / ROI"
                index={5}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Subject Cards Section (for OA-LEVEL) ── */}
      {slug === 'oa-level' && (
        <section className="pt-32 pb-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-golden mb-4 tracking-tight">Our OA-LEVEL Subjects</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive coverage of Cambridge and Edexcel syllabi with expert guidance.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SubjectCard
                title="English Language"
                description="Master English language skills including reading comprehension, writing techniques, and critical analysis. Prepare for Cambridge O-Level (1123) and IGCSE examinations with expert guidance on creative writing, directed writing, and summary skills."
                code="1123"
                index={0}
              />
              <SubjectCard
                title="English Literature"
                description="Explore literary texts from Shakespeare to contemporary works. Develop skills in textual analysis, critical interpretation, and essay writing. Covers Cambridge O-Level (2010) and A-Level (9093) syllabi with focus on poetry, prose, and drama."
                code="2010 / 9093"
                index={1}
              />
              <SubjectCard
                title="Urdu"
                description="Comprehensive Urdu language and literature preparation. Covers both language skills and literary analysis for Cambridge O-Level (3247) and A-Level (9686). Includes classical poetry, modern prose, and creative writing in Urdu."
                code="3247 / 9686"
                index={2}
              />
              <SubjectCard
                title="Mathematics"
                description="Complete mathematics curriculum from algebra to calculus. Covers Cambridge O-Level (4024) and A-Level (9709) with focus on problem-solving techniques, past paper practice, and examiner tips for achieving top grades."
                code="4024 / 9709"
                index={3}
              />
              <SubjectCard
                title="Physics"
                description="Master physics concepts from mechanics to modern physics. Covers Cambridge O-Level (5054) and A-Level (9702) with practical skills training for Paper 3 and 5. Includes past paper solutions and examiner report analysis."
                code="5054 / 9702"
                index={4}
              />
              <SubjectCard
                title="Chemistry"
                description="Comprehensive chemistry covering atomic structure to organic chemistry. Covers Cambridge O-Level (5070) and A-Level (9701) with practical laboratory skills and theoretical concepts. Includes 3D visualization of molecular structures."
                code="5070 / 9701"
                index={5}
              />
              <SubjectCard
                title="Biology"
                description="Complete biology curriculum from cells to ecosystems. Covers Cambridge O-Level (5090) and A-Level (9700) with focus on human physiology, genetics, and ecological systems. Includes practical skills and past paper mastery."
                code="5090 / 9700"
                index={6}
              />
              <SubjectCard
                title="Computer Science"
                description="Master computer science concepts from programming to systems. Covers Cambridge O-Level (2210) and IGCSE (0478) with focus on algorithm design, programming skills, and theoretical knowledge. Includes practical programming projects."
                code="2210 / 0478"
                index={7}
              />
              <SubjectCard
                title="Pakistan Studies"
                description="Comprehensive coverage of Pakistan's history, geography, and culture. Covers Cambridge O-Level (2059) with focus on historical events, geographical features, and contemporary issues. Includes source analysis and essay writing skills."
                code="2059"
                index={8}
              />
              <SubjectCard
                title="Islamiyat"
                description="Detailed study of Islamic beliefs, practices, and history. Covers Cambridge O-Level (2058) with focus on Quranic teachings, Islamic history, and contemporary Islamic issues. Includes textual analysis and critical thinking skills."
                code="2058"
                index={9}
              />
              <SubjectCard
                title="Accounting"
                description="Complete accounting curriculum from basic principles to advanced financial analysis. Covers Cambridge O-Level (7100) and A-Level (9706) with focus on financial statements, ratio analysis, and management accounting. Includes practical case studies."
                code="7100 / 9706"
                index={10}
              />
              <SubjectCard
                title="Economics"
                description="Comprehensive economics covering micro and macroeconomic concepts. Covers Cambridge O-Level (2281) and A-Level (9708) with focus on market mechanisms, government policies, and international trade. Includes real-world case studies."
                code="2281 / 9708"
                index={11}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── Courses Grid ── */}
      <section className="py-24 bg-primary-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-40 gap-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">Loading Excellence...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {courses.length > 0 ? (
                  courses.map((course, index) => (
                    <motion.div
                      key={course._id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <CourseCard
                        id={course._id}
                        title={course.title}
                        category={course.category}
                        instructor={course.instructor}
                        rating={course.rating || 5.0}
                        students={course.studentsCount || 0}
                        price={`PKR ${course.price?.toLocaleString()}`}
                        image={course.thumbnail}
                        level={course.level || "Beginner"}
                        demoVideo={course.introVideoUrl}
                      />
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-40 text-center">
                    <div className="w-20 h-20 bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-10 h-10 text-golden" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-tight mb-2">No courses in this category</h3>
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">Check back later or explore other categories</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
