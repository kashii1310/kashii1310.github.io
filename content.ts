export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/aws', label: 'AWS' },
  { href: '/linux', label: 'Linux' },
  { href: '/python', label: 'Python' },
  { href: '/devops', label: 'DevOps' },
  { href: '/practice', label: 'Practice' },
  { href: '/quizzes', label: 'Quizzes' },
  { href: '/typing', label: 'Typing Master' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
] as const

export type TopicSlug = 'aws' | 'linux' | 'python' | 'devops'

export type Topic = {
  slug: TopicSlug
  title: string
  label: string
  image: string
  imageAlt: string
  summary: string
  intro: string
  concepts: { title: string; body: string }[]
  snippetTitle: string
  snippet: string
  practiceHref?: string
}

export const topics: Topic[] = [
  {
    slug: 'aws',
    title: 'Cloud & AWS',
    label: 'Explore AWS',
    image: '/images/aws.png',
    imageAlt: 'Illustration of servers connected to a cloud across global regions',
    summary:
      'Discover cloud computing, explore AWS services, and understand the technology behind modern infrastructure.',
    intro:
      'Cloud computing lets you rent computing power, storage and networking on demand instead of buying hardware. AWS is the largest cloud platform, and understanding its building blocks opens the door to modern infrastructure.',
    concepts: [
      {
        title: 'Global infrastructure',
        body: 'AWS is organised into Regions (geographic areas) and Availability Zones (isolated data centres inside a Region). Spreading resources across AZs keeps applications available when one fails.',
      },
      {
        title: 'EC2 — virtual servers',
        body: 'Elastic Compute Cloud gives you resizable virtual machines. You choose the instance type, operating system and storage, and pay only for what you run.',
      },
      {
        title: 'S3 — object storage',
        body: 'Simple Storage Service stores files as objects inside buckets. It is durable, scalable and commonly used for backups, static websites and data lakes.',
      },
      {
        title: 'IAM — identity & access',
        body: 'Identity and Access Management controls who can do what. Follow the principle of least privilege: grant only the permissions a user or service actually needs.',
      },
      {
        title: 'VPC — networking',
        body: 'A Virtual Private Cloud is your own isolated network inside AWS, with subnets, route tables, security groups and gateways that control traffic.',
      },
      {
        title: 'Shared responsibility',
        body: 'AWS secures the cloud itself (hardware, facilities). You secure what you put in the cloud — your data, configuration, access and applications.',
      },
    ],
    snippetTitle: 'AWS CLI essentials',
    snippet: `aws configure                 # set credentials & region
aws s3 ls                     # list S3 buckets
aws s3 cp notes.txt s3://my-bucket/
aws ec2 describe-instances    # list EC2 instances
aws iam list-users            # list IAM users`,
  },
  {
    slug: 'linux',
    title: 'Linux',
    label: 'Explore Linux',
    image: '/images/linux.png',
    imageAlt: 'Illustration of a terminal window with command prompt lines',
    summary:
      'Step into the command line, explore essential commands, and discover what makes Linux so powerful.',
    intro:
      'Linux is an open-source operating system that powers most servers, cloud platforms and embedded devices. Learning it means learning how computers really work under the hood.',
    concepts: [
      {
        title: 'Kernel & shell',
        body: 'The kernel is the core that manages hardware, memory and processes. The shell (like Bash) is the program that reads your commands and asks the kernel to act on them.',
      },
      {
        title: 'Everything is a file',
        body: 'Devices, processes and configuration all appear as files. The filesystem starts at / and important directories include /etc, /home, /var and /usr.',
      },
      {
        title: 'Permissions',
        body: 'Every file has read (r), write (w) and execute (x) permissions for the owner, group and others. chmod changes them and chown changes ownership.',
      },
      {
        title: 'Processes',
        body: 'Every running program is a process with a PID. Use ps, top and kill to inspect and manage them.',
      },
      {
        title: 'Services',
        body: 'systemd manages background services. systemctl starts, stops and checks services, and journalctl reads their logs.',
      },
      {
        title: 'Package management',
        body: 'Distributions install software through package managers such as apt (Debian/Ubuntu) or dnf (Fedora/RHEL).',
      },
    ],
    snippetTitle: 'Everyday commands',
    snippet: `pwd                  # where am I?
ls -la               # list all files, including hidden
mkdir projects       # create a directory
chmod 755 script.sh  # rwx for owner, r-x for others
df -h                # disk space
systemctl status nginx
tail -f /var/log/syslog`,
    practiceHref: '/practice?topic=linux',
  },
  {
    slug: 'python',
    title: 'Python',
    label: 'Explore Python',
    image: '/images/python.png',
    imageAlt: 'Illustration of a laptop with abstract code blocks',
    summary:
      'From simple logic to creative solutions, discover the possibilities of programming with Python.',
    intro:
      'Python is a readable, versatile programming language used for automation, data analysis, web development and DevOps scripting. Its clean syntax makes it a great first language.',
    concepts: [
      {
        title: 'Variables & data types',
        body: 'Variables store values. Core types include int, float, str, bool, list, tuple, dict and set.',
      },
      {
        title: 'Indentation matters',
        body: 'Python uses indentation instead of braces to define blocks of code. Consistent spacing is part of the syntax.',
      },
      {
        title: 'Conditions & loops',
        body: 'if / elif / else make decisions. for loops iterate over sequences and while loops repeat until a condition becomes false.',
      },
      {
        title: 'Data structures',
        body: 'Lists are ordered and mutable, tuples are ordered and immutable, dictionaries store key-value pairs and sets hold unique items.',
      },
      {
        title: 'Functions',
        body: 'Functions, defined with def, package reusable logic. They take parameters and can return values.',
      },
      {
        title: 'Object-oriented programming',
        body: 'Classes are blueprints and objects are instances. __init__() sets up a new object, and inheritance lets classes reuse behaviour.',
      },
    ],
    snippetTitle: 'A small example',
    snippet: `def count_vowels(text: str) -> int:
    return sum(1 for ch in text.lower() if ch in "aeiou")

students = {"Asha": 88, "Ravi": 92}
for name, marks in students.items():
    print(f"{name}: {marks}")

print(count_vowels("TechNest"))  # 2`,
    practiceHref: '/practice?topic=python',
  },
  {
    slug: 'devops',
    title: 'DevOps',
    label: 'Explore DevOps',
    image: '/images/devops.png',
    imageAlt: 'Illustration of a continuous delivery pipeline shaped like an infinity loop',
    summary:
      'Explore automation, continuous integration, deployment, and the practices behind modern software delivery.',
    intro:
      'DevOps brings development and operations together through collaboration, automation and continuous improvement, so teams can ship software quickly and reliably.',
    concepts: [
      {
        title: 'The pipeline',
        body: 'Plan → Code → Build → Test → Release → Deploy → Operate → Monitor. Each phase feeds the next, and feedback loops keep improving the process.',
      },
      {
        title: 'Version control',
        body: 'Git tracks every change to code. Branches, commits and pull requests make collaboration safe and reviewable.',
      },
      {
        title: 'Continuous integration',
        body: 'CI automatically builds and tests code each time changes are pushed, catching problems early. Jenkins and GitHub Actions are common tools.',
      },
      {
        title: 'Containers',
        body: 'Docker packages an application with everything it needs, so it runs the same on a laptop, a test server or in the cloud.',
      },
      {
        title: 'Infrastructure as code',
        body: 'Tools like Terraform describe servers and networks in files, making infrastructure repeatable, reviewable and version-controlled.',
      },
      {
        title: 'Monitoring',
        body: 'Logs, metrics and alerts show how systems behave in production, so teams can respond to issues before users notice.',
      },
    ],
    snippetTitle: 'Toolchain at a glance',
    snippet: `git checkout -b feature/login
git commit -m "Add login form"
docker build -t technest-app .
docker run -p 8080:80 technest-app
terraform plan && terraform apply`,
  },
]

export type QuestionLevel = { level: number; title: string; questions: string[] }

export const linuxQuestions: QuestionLevel[] = [
  {
    level: 1,
    title: 'Linux Fundamentals',
    questions: [
      'What is Linux, and why is it called an open-source operating system?',
      'What is the difference between Linux and Windows?',
      'What is a Linux distribution? Give three examples.',
      'What is the purpose of the Linux kernel?',
      'What is the difference between CLI and GUI?',
      'What is a shell in Linux?',
      'What is the difference between Bash and Terminal?',
      'How do you check your current username?',
      'How do you check the Linux version?',
      'What is the root user?',
    ],
  },
  {
    level: 2,
    title: 'Files and Directories',
    questions: [
      'Which command displays the current working directory?',
      'How do you list hidden files?',
      'What is the difference between cd and pwd?',
      'How do you create a directory?',
      'How do you create an empty file?',
      'What is the difference between cp and mv?',
      'How do you delete an empty directory?',
      'How do you display the contents of a file?',
      'What is the difference between absolute and relative paths?',
      'How do you search for a file by name?',
    ],
  },
  {
    level: 3,
    title: 'Permissions and Users',
    questions: [
      'Explain Linux file permissions: read, write and execute.',
      'What does chmod 755 mean?',
      'What is the purpose of chown?',
      'How do you create a new Linux user?',
      'How do you switch between users?',
      'What is the purpose of the /etc/passwd file?',
      'What is the difference between root and a normal user?',
      'What does sudo do?',
      'What is a Linux group?',
      'How do you check the permissions of a file?',
    ],
  },
  {
    level: 4,
    title: 'Processes and System Administration',
    questions: [
      'What does the ps command display?',
      'What is the purpose of top?',
      'How do you check disk space?',
      'How do you check memory usage?',
      'What is a process ID (PID)?',
      'What is the difference between a running and stopped service?',
      'What does systemctl do?',
      'How do you check whether Nginx is running?',
      'What is the purpose of journalctl?',
      'What is the difference between apt update and apt upgrade?',
    ],
  },
  {
    level: 5,
    title: 'Real-World Scenarios',
    questions: [
      'A directory contains 20 files. How would you list only .log files?',
      'A website is not loading. What Linux commands would you use to investigate?',
      'Your server is running out of disk space. How would you investigate?',
      'A user cannot access a file. How would you troubleshoot permissions?',
      'How would you find a process consuming high CPU?',
      'You accidentally created a file in the wrong directory. How would you move it?',
      'How would you monitor a log file continuously?',
      'How would you check whether a particular port is listening?',
      'How would you schedule a recurring task in Linux?',
      'Your Nginx service has stopped. Describe your troubleshooting approach.',
    ],
  },
]

export const pythonQuestions: QuestionLevel[] = [
  {
    level: 1,
    title: 'Python Fundamentals',
    questions: [
      'What is Python, and where is it commonly used?',
      'What are variables in Python?',
      'What are the main built-in data types?',
      'What is the difference between a list and a tuple?',
      'What is the purpose of the print() function?',
      'What is type casting?',
      'What is the difference between = and ==?',
      'What are Python comments?',
      'What is indentation in Python?',
      'What is the difference between mutable and immutable objects?',
    ],
  },
  {
    level: 2,
    title: 'Conditions and Loops',
    questions: [
      'What is the purpose of an if statement?',
      'What is the difference between if, elif and else?',
      'What is a for loop?',
      'What is a while loop?',
      'What is the purpose of range()?',
      'What is the difference between break and continue?',
      'Write a program to check whether a number is even or odd.',
      'Write a program to find the largest of three numbers.',
      'Write a program to calculate the sum of numbers from 1 to 100.',
      'Write a program to print a multiplication table.',
    ],
  },
  {
    level: 3,
    title: 'Data Structures',
    questions: [
      'What is a list in Python?',
      'How do you add an element to a list?',
      'What is the difference between append() and extend()?',
      'What is a dictionary?',
      'How do you access a dictionary value?',
      'What is a set, and why does it remove duplicates?',
      'What is list slicing?',
      'What is list comprehension?',
      'How do you sort a list?',
      'How do you find duplicate elements in a list?',
    ],
  },
  {
    level: 4,
    title: 'Functions and OOP',
    questions: [
      'What is a function?',
      'What is the difference between parameters and arguments?',
      'What does the return statement do?',
      'What are default arguments?',
      'What is a lambda function?',
      'What is object-oriented programming?',
      'What is a class?',
      'What is an object?',
      'What is inheritance?',
      'What is the purpose of __init__()?',
    ],
  },
  {
    level: 5,
    title: 'Real-World Scenarios',
    questions: [
      'Write a program to count words in a sentence.',
      'Write a program to find the factorial of a number.',
      'Write a program to reverse a string.',
      'Write a program to check whether a string is a palindrome.',
      'Write a program to count vowels in a string.',
      'Create a program that reads a text file and counts its lines.',
      'Create a simple calculator using functions.',
      'Write a program to handle invalid user input using exception handling.',
      'Create a program that stores student names and marks in a dictionary.',
      'Create a simple task manager using Python lists and functions.',
    ],
  },
]

export type QuizQuestion = { question: string; options: string[]; answer: number }

export const quizQuestions: QuizQuestion[] = [
  { question: 'Which Linux command displays the current directory?', options: ['ls', 'pwd', 'cd', 'whoami'], answer: 1 },
  { question: 'Which command creates a directory in Linux?', options: ['touch', 'cat', 'mkdir', 'mv'], answer: 2 },
  { question: 'Which Python data type stores key-value pairs?', options: ['List', 'Tuple', 'Dictionary', 'Set'], answer: 2 },
  { question: 'Which keyword defines a function in Python?', options: ['function', 'def', 'func', 'define'], answer: 1 },
  { question: 'Which command displays running processes in Linux?', options: ['ps', 'pwd', 'mkdir', 'touch'], answer: 0 },
  { question: 'What does len() return in Python?', options: ['Data type', 'Length or item count', 'Memory address', 'Variable name'], answer: 1 },
  { question: 'Which Linux command changes file permissions?', options: ['chown', 'chmod', 'chgrp', 'passwd'], answer: 1 },
  { question: 'Which loop iterates over items in a Python list?', options: ['for', 'switch', 'repeat', 'select'], answer: 0 },
  { question: 'Which command checks filesystem disk space?', options: ['free', 'top', 'df -h', 'whoami'], answer: 2 },
  { question: 'Which Python keyword handles exceptions?', options: ['catch', 'error', 'except', 'finally'], answer: 2 },
]

export const typingLessons = [
  { lesson: 1, skill: 'Home row keys: ASDF JKL;', text: 'asdf jkl; asdf jkl; fjdk slaa ;lkj fdsa jjkk ffdd sall dad lad fad' },
  { lesson: 2, skill: 'Top row keys: QWERTY', text: 'qwer tyui op qwerty type write quiet power tower prior route' },
  { lesson: 3, skill: 'Bottom row keys: ZXCV', text: 'zxcv bnm zinc cave move climb exam next box vex zoom' },
  { lesson: 4, skill: 'Capital letters and Shift', text: 'Linux Python Docker Jenkins AWS Git Nginx Bash Ubuntu Terraform' },
  { lesson: 5, skill: 'Numbers and symbols', text: 'chmod 755 file.sh && echo $HOME > /tmp/out_1.txt # port 8080' },
  { lesson: 6, skill: 'Punctuation', text: 'Learn, explore; experiment: build! Is it ready? Yes, it is.' },
  { lesson: 7, skill: 'Full sentences', text: 'Every command has a purpose. Every problem has a solution.' },
  { lesson: 8, skill: 'Paragraph typing', text: 'Technology is more than just learning concepts. It is about exploring ideas, solving problems and turning curiosity into something meaningful.' },
  { lesson: 9, skill: 'Technical vocabulary', text: 'kernel shell process daemon container pipeline repository deployment availability zone' },
  { lesson: 10, skill: 'Timed typing tests', text: 'Use the timed challenge below to measure your words per minute and accuracy.' },
]

export const typingParagraphs = [
  {
    id: 'beginner',
    level: 'Beginner — Level 1',
    texts: [
      'Linux is an open-source operating system. It is widely used in servers, cloud computing and software development. Learning Linux helps us understand how computers and servers work.',
      'A computer follows simple steps. It takes input, processes it and gives output. When we learn the basics well, harder topics become much easier to understand.',
      'Practice a little every day. Sit up straight, keep your fingers on the home row and look at the screen, not the keys. Speed will come with time.',
      'The cloud is a network of computers that we can use over the internet. We can store files, run apps and share data without buying our own servers.',
      'Every expert was once a beginner. Ask questions, try new things and do not fear mistakes. Each error teaches you something new about how things work.',
    ],
  },
  {
    id: 'intermediate',
    level: 'Intermediate — Level 2',
    texts: [
      'Python is a powerful programming language used for automation, data analysis and web development. Developers use functions, loops, classes and modules to build reusable and maintainable applications.',
      'The Linux shell lets you move between directories, create files and manage processes. Commands like ls, cd, mkdir and grep become second nature with regular practice.',
      'Version control keeps a history of every change in a project. With Git, developers create branches, commit their work and merge changes after review.',
      'A web server receives requests from browsers and sends back responses. Nginx and Apache are popular servers that can host websites and act as reverse proxies.',
      'Good code is easy to read. Use clear variable names, write small functions and add tests so that you and your team can change things with confidence.',
    ],
  },
  {
    id: 'advanced',
    level: 'Advanced — Level 3',
    texts: [
      'DevOps brings development and operations teams together through collaboration, automation and continuous improvement. Tools such as Linux, Git, Docker, Jenkins and cloud platforms help teams build, test and deploy applications efficiently.',
      'Containers package an application with its dependencies, so it runs the same way on a laptop, a test server or in production. Kubernetes schedules those containers across a cluster and restarts them when they fail.',
      'Infrastructure as Code describes servers, networks and databases in version-controlled files. Terraform compares the desired state with the real state and applies only the changes that are required.',
      'A CI/CD pipeline runs on every commit: it installs dependencies, executes tests, builds an artifact and deploys it. Fast feedback means bugs are caught early, when they are cheapest to fix.',
      'Observability combines logs, metrics and traces. When latency spikes at 02:30, engineers check dashboards, read error logs and follow a request through each service to find the root cause.',
    ],
  },
]

export const typingTips = [
  'Looking down at the keyboard instead of the screen.',
  'Rushing for speed before accuracy is steady.',
  'Resting fingers away from the home row.',
  'Using one finger for keys that belong to another.',
  'Skipping practice — five minutes daily beats one hour weekly.',
]

export const dailyChallenge = [
  { day: 'Monday', task: '10 Linux questions', href: '/practice?topic=linux' },
  { day: 'Tuesday', task: '10 Python questions', href: '/practice?topic=python' },
  { day: 'Wednesday', task: 'Linux terminal practice', href: '/linux' },
  { day: 'Thursday', task: 'Python coding problems', href: '/practice?topic=python' },
  { day: 'Friday', task: '10-question mixed quiz', href: '/quizzes' },
  { day: 'Saturday', task: '5-minute typing test', href: '/typing' },
  { day: 'Sunday', task: 'Revision and progress review', href: '/resources' },
]

export const resources = [
  {
    group: 'Official documentation',
    items: [
      { title: 'AWS Documentation', href: 'https://docs.aws.amazon.com/', note: 'Guides and references for every AWS service.' },
      { title: 'Python Docs', href: 'https://docs.python.org/3/', note: 'The official Python 3 tutorial and library reference.' },
      { title: 'The Linux Documentation Project', href: 'https://tldp.org/', note: 'Classic guides and HOWTOs for Linux.' },
      { title: 'Docker Docs', href: 'https://docs.docker.com/', note: 'Containers from first run to production.' },
    ],
  },
  {
    group: 'Practice & references',
    items: [
      { title: 'Linux man pages', href: 'https://man7.org/linux/man-pages/', note: 'Every command, every flag.' },
      { title: 'Git Book', href: 'https://git-scm.com/book/en/v2', note: 'Free, complete guide to Git.' },
      { title: 'AWS Skill Builder', href: 'https://skillbuilder.aws/', note: 'Free AWS learning paths.' },
      { title: 'Roadmap.sh — DevOps', href: 'https://roadmap.sh/devops', note: 'A visual guide to the DevOps landscape.' },
    ],
  },
]
