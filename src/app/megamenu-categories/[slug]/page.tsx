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

const megamenuCategories: { [key: string]: { name: string; description: string; keywords: string[]; subcategories?: { name: string; subjects: string[]; keywords: string[] }[] } } = {
  'languages': {
    name: 'Languages',
    description: 'Learn new languages including German, Spanish, French, Arabic, and more',
    keywords: ['german', 'spanish', 'french', 'arabic', 'language', 'languages'],
    subcategories: [
      {
        name: 'English',
        subjects: ['English Language', 'English Literature', 'IELTS'],
        keywords: ['english', 'language', 'literature', 'ielts', '1123', '8021', '9093']
      },
      {
        name: 'Urdu',
        subjects: ['Urdu Language', 'Urdu Literature'],
        keywords: ['urdu', 'literature', 'language', '3247', '9686']
      },
      {
        name: 'Foreign Languages',
        subjects: ['German', 'French', 'Spanish', 'Arabic'],
        keywords: ['german', 'french', 'spanish', 'arabic', 'foreign', 'language']
      }
    ]
  },
  'technology': {
    name: 'Technology',
    description: 'Master programming, web development, data science, and cutting-edge technology',
    keywords: ['python', 'javascript', 'web dev', 'web development', 'data science', 'programming', 'tech', 'technology']
  },
  'professional': {
    name: 'Professional',
    description: 'Develop skills in marketing, finance, management, and entrepreneurship',
    keywords: ['marketing', 'business', 'finance', 'project mgmt', 'project management', 'professional'],
    subcategories: [
      {
        name: 'Business',
        subjects: ['Accounting', 'Economics', 'Business Studies', 'Commerce'],
        keywords: ['accounting', 'economics', 'business studies', 'commerce', '7100', '9706', '9707', '9708']
      }
    ]
  },
  'oa-level': {
    name: 'OA-LEVEL',
    description: 'School & exam preparation',
    keywords: ['math', 'science', 'english', 'o-levels', 'academic', 'school', 'oa-level'],
    subcategories: [
      {
        name: 'Sciences',
        subjects: ['Physics', 'Chemistry', 'Biology', 'Computer Science'],
        keywords: ['physics', 'chemistry', 'biology', 'computer science', '5054', '5070', '5090', '2210', '9702', '9701', '9700', '0478']
      },
      {
        name: 'Humanities',
        subjects: ['Pakistan Studies', 'Islamiyat', 'Geography', 'History'],
        keywords: ['pakistan studies', 'islamiyat', 'geography', 'history', '2059', '2058', '0460', '0470', '9489', '9488', '9696', '9489']
      },
      {
        name: 'Languages',
        subjects: ['English', 'Urdu'],
        keywords: ['english', 'urdu', 'language', '1123', '8021', '9093', '3247', '9686']
      },
      {
        name: 'Business',
        subjects: ['Accounting', 'Economics', 'Business Studies', 'Commerce'],
        keywords: ['accounting', 'economics', 'business studies', 'commerce', '7100', '9706', '9707', '9708']
      }
    ]
  },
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

export default function MegamenuCategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categoryInfo = megamenuCategories[slug] || { name: slug, description: 'Explore courses in this category', keywords: [slug] };

  const currentHero = categoryHeroData[slug] || {
    badge: `${categoryInfo.name} Academy`,
    title: (
      <>
        Discover Excellence in <br />
        <span className="text-golden">{categoryInfo.name}</span>
      </>
    ),
    image: '/images/technology.jpg',
    description: categoryInfo.description,
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        // Filter courses by keywords in title or description
        const filtered = res.data.filter((course: any) => {
          const searchText = `${course.title} ${course.description} ${course.category}`.toLowerCase();
          return categoryInfo.keywords.some(keyword => searchText.includes(keyword));
        });
        setCourses(filtered);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [slug, categoryInfo.keywords]);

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
                  alt={categoryInfo.name} 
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

      {/* ── Subcategories Section (for OA-LEVEL) ── */}
      {categoryInfo.subcategories && (
        <section className="py-16 bg-primary-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-primary-900 mb-8 tracking-tight">Subject Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoryInfo.subcategories.map((subcategory, index) => (
                <motion.div
                  key={subcategory.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-primary-100 hover:border-golden/50 transition-all"
                >
                  <h3 className="text-lg font-black text-primary-900 mb-3">{subcategory.name}</h3>
                  <ul className="space-y-2">
                    {subcategory.subjects.map((subject) => (
                      <li key={subject} className="text-sm text-gray-600 font-medium">{subject}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* ── Subject Cards Section (for Languages) ── */}
      {slug === 'languages' && (
        <section className="py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-primary-900 mb-4 tracking-tight">Our Language Courses</h2>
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
        <section className="py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-primary-900 mb-4 tracking-tight">Our Technology Courses</h2>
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
        <section className="py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-primary-900 mb-4 tracking-tight">Our Professional Courses</h2>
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

      {/* ── Why Choose OA-LEVEL Section ── */}
      {slug === 'oa-level' && (
        <section className="py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-primary-900 mb-4 tracking-tight">Why Choose OAKSIS for OA-LEVEL?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive preparation for Cambridge and Edexcel examinations with expert guidance and proven results.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '📚',
                  title: 'Expert Faculty',
                  description: 'Learn from certified examiners and subject specialists with years of experience in Cambridge and Edexcel curricula.'
                },
                {
                  icon: '🎯',
                  title: 'Exam-Focused Approach',
                  description: 'Past paper mastery, examiner reports analysis, and technique training for maximum grades.'
                },
                {
                  icon: '📈',
                  title: 'Proven Results',
                  description: 'Consistent A* and A grades with our systematic approach to examination preparation.'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-primary-50 rounded-2xl p-8 text-center hover:bg-primary-100 transition-all"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-black text-primary-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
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
