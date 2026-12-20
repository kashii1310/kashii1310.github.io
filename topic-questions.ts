import type { TopicSlug } from '@/lib/content'

export type TopicQuestion = {
  question: string
  answer: string
  code?: string
}

export const topicQuestions: Partial<Record<TopicSlug, TopicQuestion[]>> = {
  aws: [
    {
      question: 'What is cloud computing?',
      answer:
        'Cloud computing means renting computing resources — servers, storage, databases, networking — over the internet instead of buying and running your own hardware. You pay only for what you use and can scale up or down in minutes.',
    },
    {
      question: 'What is AWS?',
      answer:
        'Amazon Web Services (AWS) is a cloud platform offering 200+ services such as compute (EC2), storage (S3), databases (RDS, DynamoDB) and networking (VPC). It is the most widely used public cloud.',
    },
    {
      question: 'What are IaaS, PaaS and SaaS?',
      answer:
        'IaaS gives you raw infrastructure you manage yourself (EC2). PaaS gives you a platform where you just deploy code (Elastic Beanstalk). SaaS is a finished application you simply use (Gmail, Salesforce).',
    },
    {
      question: 'What are Regions and Availability Zones?',
      answer:
        'A Region is a geographic area, such as ap-south-1 (Mumbai). Each Region contains multiple Availability Zones — separate data centres with their own power and networking. Spreading an app across AZs keeps it running if one fails.',
    },
    {
      question: 'What is EC2?',
      answer:
        'Elastic Compute Cloud (EC2) provides virtual servers called instances. You choose the operating system (AMI), size (instance type), storage and network settings, and pay per second while it runs.',
      code: 'aws ec2 describe-instances --region ap-south-1',
    },
    {
      question: 'What is S3 and what is a bucket?',
      answer:
        'Simple Storage Service (S3) is object storage for files of any size. Files (objects) are stored in buckets, which have globally unique names. S3 is highly durable and is often used for backups, static websites and media.',
      code: 'aws s3 mb s3://technest-notes\naws s3 cp notes.txt s3://technest-notes/',
    },
    {
      question: 'What is IAM?',
      answer:
        'Identity and Access Management (IAM) controls who can do what in your AWS account. You create users, groups and roles, and attach policies that allow or deny specific actions. Always follow the principle of least privilege.',
    },
    {
      question: 'Why should you not use the root account for daily work?',
      answer:
        'The root user has unrestricted access to everything, including billing and account closure. Secure it with MFA, lock it away, and use IAM users or roles with only the permissions you need for everyday tasks.',
    },
    {
      question: 'What is a VPC?',
      answer:
        'A Virtual Private Cloud (VPC) is your own isolated network inside AWS. You define IP ranges, subnets (public and private), route tables and gateways to control how resources connect to each other and the internet.',
    },
    {
      question: 'What is the difference between a Security Group and a NACL?',
      answer:
        'A Security Group is a stateful firewall attached to an instance — return traffic is allowed automatically. A Network ACL is a stateless firewall on a subnet — you must allow inbound and outbound traffic explicitly.',
    },
    {
      question: 'What is Auto Scaling?',
      answer:
        'Auto Scaling automatically adds or removes EC2 instances based on demand, such as CPU usage. It keeps the app responsive during traffic spikes and saves money when traffic is low.',
    },
    {
      question: 'What is an Elastic Load Balancer?',
      answer:
        'A load balancer spreads incoming traffic across multiple instances or containers, checks their health, and stops sending requests to unhealthy ones. The Application Load Balancer works at HTTP level; the Network Load Balancer at TCP level.',
    },
    {
      question: 'What is AWS Lambda?',
      answer:
        'Lambda is serverless compute: you upload a function and AWS runs it in response to events (an HTTP request, an S3 upload, a schedule). There are no servers to manage and you pay only for execution time.',
      code: 'def handler(event, context):\n    return {"statusCode": 200, "body": "Hello from TechNest"}',
    },
    {
      question: 'What is the difference between RDS and DynamoDB?',
      answer:
        'RDS is a managed relational (SQL) database such as MySQL or PostgreSQL, suited to structured data and joins. DynamoDB is a managed NoSQL key-value database built for very fast, massive-scale reads and writes.',
    },
    {
      question: 'What is CloudWatch used for?',
      answer:
        'CloudWatch collects metrics and logs from your AWS resources and applications. You can build dashboards, and create alarms that notify you or trigger actions — for example, scaling out when CPU stays above 70%.',
    },
    {
      question: 'What is the Shared Responsibility Model?',
      answer:
        'AWS is responsible for security of the cloud — hardware, data centres and the global network. You are responsible for security in the cloud — your data, IAM permissions, OS patches, firewall rules and encryption settings.',
    },
  ],
}
