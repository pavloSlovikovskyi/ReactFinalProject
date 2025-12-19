import { Profile } from '../lab2/components/Profile.jsx'

function Lab2() {
  const users = [
    { id: 1, name: 'Leanne Graham', role: 'Software Engineer', avatarUrl: 'https://avatar.iran.liara.run/public/24' },
    { id: 2, name: 'Ervin Howell', role: 'Full-Stack Developer', avatarUrl: 'https://avatar.iran.liara.run/public/13' },
    { id: 3, name: 'Clementine Bauch', role: 'Product Manager', avatarUrl: 'https://avatar.iran.liara.run/public/2' },
    { id: 4, name: 'Patricia Lebsack', role: 'UX Designer', avatarUrl: 'https://avatar.iran.liara.run/public/38' },
    { id: 5, name: 'Chelsey Dietrich', role: 'QA Engineer', avatarUrl: 'https://avatar.iran.liara.run/public/32' },
    { id: 6, name: 'Dennis Schulist', role: 'DevOps Engineer', avatarUrl: 'https://avatar.iran.liara.run/public/49' },
    { id: 7, name: 'Kurtis Weissnat', role: 'Backend Developer', avatarUrl: 'https://avatar.iran.liara.run/public/43' },
    { id: 8, name: 'Nicholas Runolf', role: 'Project Owner', avatarUrl: 'https://avatar.iran.liara.run/public/18' },
    { id: 9, name: 'Glenna Reichert', role: 'UI/UX Lead', avatarUrl: 'https://avatar.iran.liara.run/public/22' },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
          Team Directory
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          React Components & Props Example (Lab 2)
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map((user) => (
          <Profile
            key={user.id}
            name={user.name}
            role={user.role}
            avatarUrl={user.avatarUrl}
          />
        ))}
      </div>
    </div>
  )
}

export default Lab2