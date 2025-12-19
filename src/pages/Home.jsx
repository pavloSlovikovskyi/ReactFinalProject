import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SchoolIcon from '@mui/icons-material/School';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';

function Home() {
  const skills = ["React", "JavaScript", ".NET", "Redux", "Material UI", "Tailwind CSS", "Git"];

  const labs = [
    {
      id: 2,
      title: "Lab 2: Profile Layout",
      description: "Перші кроки в React. Створення компонентів профілю та робота з пропсами.",
      link: "/lab2",
      icon: <SchoolIcon className="text-blue-500" fontSize="large" />,
      color: "hover:border-blue-500",
    },
    {
      id: 3,
      title: "Lab 3: Todo List (Basic)",
      description: "Базова робота зі станом (useState). Додавання та видалення завдань.",
      link: "/lab3",
      icon: <CodeIcon className="text-emerald-500" fontSize="large" />,
      color: "hover:border-emerald-500",
    },
    {
      id: 4,
      title: "Lab 4: Advanced App",
      description: "Інтеграція Redux Toolkit та Material UI. Глобальний стейт і теми.",
      link: "/todo-list",
      icon: <StorageIcon className="text-purple-500" fontSize="large" />,
      color: "hover:border-purple-500",
    },
  ];

  return (
    <div className="space-y-16">
      
      {/* Hero Section */}
      <section className="text-center space-y-6 py-10 md:py-20">
        <div className="inline-block p-2 px-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
          Available for hire 🚀
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Pavlo Slovikovskyi</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Full-stack developer student focusing on modern web technologies. 
          Building responsive user interfaces with React & robust backends with .NET.
        </p>
        
        {/* Skills Chips */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {skills.map((skill) => (
            <span key={skill} className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-semibold shadow-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Labs</h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">University Projects</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab) => (
            <Link 
              key={lab.id} 
              to={lab.link}
              className={`group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${lab.color} hover:border-2 hover:-translate-y-1`}
            >
              <div>
                <div className="mb-4 bg-slate-50 dark:bg-slate-800 w-12 h-12 flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform">
                  {lab.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {lab.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                  {lab.description}
                </p>
              </div>
              
              <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:translate-x-2 transition-transform">
                View Project <ArrowForwardIcon fontSize="small" className="ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Home