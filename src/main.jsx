import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard,
  PenLine,
  CalendarDays,
  Library,
  Layers,
  BarChart3,
  Users,
  Plug,
  Settings as SettingsIcon,
  Sparkles,
  Search,
  Bell,
  Plus,
  Wand2,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  FileText,
  Repeat2,
  BrainCircuit,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import './styles.css';

const nav = [
  ['Dashboard', LayoutDashboard],
  ['AI Writer', PenLine],
  ['Calendar', CalendarDays],
  ['Campaigns', Layers],
  ['Library', Library],
  ['Templates', FileText],
  ['Brand Voice', BrainCircuit],
  ['Analytics', BarChart3],
  ['Team', Users],
  ['Integrations', Plug],
  ['Settings', SettingsIcon]
];

const posts = [
  { platform: 'LinkedIn', title: 'Why AI Won’t Replace Great Marketers', status: 'Scheduled', time: '10:00 AM', owner: 'Sarah', engagement: 78 },
  { platform: 'X/Twitter', title: '7 Lessons From Building SaaS', status: 'Draft', time: '2:30 PM', owner: 'Hasnat', engagement: 64 },
  { platform: 'Newsletter', title: 'Weekly Growth Notes', status: 'Review', time: '6:00 PM', owner: 'Ali', engagement: 82 },
  { platform: 'LinkedIn', title: 'Building a Founder-Led Content System', status: 'Published', time: 'Yesterday', owner: 'Sarah', engagement: 91 }
];

const campaigns = [
  { name: 'AI Founder Series', platforms: 'LinkedIn, X', posts: 12, progress: 72, status: 'Active' },
  { name: 'Product Launch Week', platforms: 'LinkedIn, Email', posts: 8, progress: 100, status: 'Scheduled' },
  { name: 'Data Engineering Tips', platforms: 'X, LinkedIn', posts: 20, progress: 35, status: 'Draft' }
];

const analytics = [
  { day: 'Mon', impressions: 12000, engagement: 6.2 },
  { day: 'Tue', impressions: 17000, engagement: 7.1 },
  { day: 'Wed', impressions: 14400, engagement: 5.8 },
  { day: 'Thu', impressions: 21000, engagement: 8.4 },
  { day: 'Fri', impressions: 26000, engagement: 9.1 },
  { day: 'Sat', impressions: 19000, engagement: 7.4 },
  { day: 'Sun', impressions: 31000, engagement: 9.8 }
];

const templates = [
  'Contrarian Opinion Post',
  'Before vs After Story',
  '7-Step Educational Thread',
  'Founder Lesson Post',
  'Product Launch Announcement',
  'Case Study Breakdown',
  'Newsletter Intro',
  'AI Trend Commentary'
];

function Badge({ children }) {
  return (
    <span className={`badge ${String(children).toLowerCase().replace('/', '')}`}>
      {children}
    </span>
  );
}

function Card({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Sidebar({ page, setPage, open, setOpen }) {
  return (
    <aside className={`sidebar ${open ? 'show' : ''}`}>
      <div className="brand">
        <div className="logo">
          <Sparkles size={20} />
        </div>

        <div>
          <b>ContentAI</b>
          <span>Automation Engine</span>
        </div>

        <button className="mobileClose" onClick={() => setOpen(false)}>
          <X />
        </button>
      </div>

      <nav>
        {nav.map(([name, Icon]) => (
          <button
            key={name}
            onClick={() => {
              setPage(name);
              setOpen(false);
            }}
            className={page === name ? 'active' : ''}
          >
            <Icon size={18} />
            {name}
          </button>
        ))}
      </nav>

      <div className="credits">
        <span>AI Credits</span>
        <b>3,420 / 10,000</b>
        <div>
          <i style={{ width: '34%' }} />
        </div>
        <button>Upgrade Plan</button>
      </div>
    </aside>
  );
}

function Header({ page, setOpen }) {
  return (
    <header className="top">
      <button className="hamb" onClick={() => setOpen(true)}>
        <Menu />
      </button>

      <div>
        <h1>{page}</h1>
        <p>Plan, create, schedule, and optimize AI-powered content.</p>
      </div>

      <div className="actions">
        <div className="search">
          <Search size={16} />
          <input placeholder="Search content..." />
        </div>

        <button className="icon">
          <Bell size={18} />
        </button>

        <button className="primary">
          <Plus size={16} />
          New Content
        </button>
      </div>
    </header>
  );
}

function Table() {
  return (
    <table>
      <thead>
        <tr>
          <th>Platform</th>
          <th>Title</th>
          <th>Status</th>
          <th>Time</th>
          <th>Owner</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {posts.map((p) => (
          <tr key={p.title}>
            <td>{p.platform}</td>
            <td>
              <b>{p.title}</b>
            </td>
            <td>
              <Badge>{p.status}</Badge>
            </td>
            <td>{p.time}</td>
            <td>{p.owner}</td>
            <td>
              <button className="ghost">Open</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Dashboard() {
  return (
    <div className="gridPage">
      <div className="stats">
        {[
          ['Scheduled Posts', '18', Clock],
          ['Drafts Review', '7', AlertCircle],
          ['Engagement Growth', '+24%', CheckCircle2],
          ['AI Credits Used', '34%', Sparkles]
        ].map(([a, b, Icon]) => (
          <Card key={a}>
            <Icon />
            <span>{a}</span>
            <b>{b}</b>
          </Card>
        ))}
      </div>

      <Card className="wide">
        <div className="sectionHead">
          <h2>Today’s Content Queue</h2>
          <button className="secondary">
            <Wand2 size={16} />
            Generate Weekly Plan
          </button>
        </div>
        <Table />
      </Card>

      <Card>
        <h2>AI Recommendations</h2>
        <div className="suggestions">
          <p>Generate 3 LinkedIn posts from your top-performing “AI workflows” topic.</p>
          <p>Your best engagement window is Thursday around 10 AM.</p>
          <p>Repurpose yesterday’s post into a 7-part X thread.</p>
        </div>
      </Card>
    </div>
  );
}

function AIWriter() {
  const [output, setOutput] = useState(
    `AI will not replace great marketers.

But marketers who use AI will replace those who ignore leverage.

The best teams are not using AI to write more noise. They are using it to test hooks, repurpose ideas, and move faster with a consistent brand voice.

What part of your content workflow would you automate first?`
  );

  return (
    <div className="writer">
      <Card>
        <h2>Generate Content</h2>

        <label>
          Content Type
          <select>
            <option>LinkedIn Post</option>
            <option>X Thread</option>
            <option>Newsletter</option>
            <option>Blog Intro</option>
          </select>
        </label>

        <label>
          Topic
          <textarea defaultValue="How AI helps founders save time" />
        </label>

        <label>
          Audience
          <input defaultValue="B2B SaaS founders" />
        </label>

        <label>
          Tone
          <select>
            <option>Insightful, confident, practical</option>
            <option>Bold and viral</option>
            <option>Professional</option>
          </select>
        </label>

        <button
          className="primary full"
          onClick={() =>
            setOutput(
              output +
                '\n\nGenerated variation: Turn one strong idea into seven platform-ready assets.'
            )
          }
        >
          <Wand2 size={16} />
          Generate
        </button>
      </Card>

      <Card className="editor">
        <div className="sectionHead">
          <h2>Generated Output</h2>
          <Badge>Brand Match 94</Badge>
        </div>

        <textarea value={output} onChange={(e) => setOutput(e.target.value)} />

        <div className="score">
          <span>Clarity 92</span>
          <span>Engagement 86</span>
          <span>Readability 90</span>
        </div>

        <div className="row">
          <button className="secondary">Improve Hook</button>
          <button className="secondary">Make Shorter</button>
          <button className="primary">
            <Send size={16} />
            Schedule
          </button>
        </div>
      </Card>
    </div>
  );
}

function Calendar() {
  return (
    <Card>
      <div className="sectionHead">
        <h2>Content Calendar</h2>
        <div>
          <button className="secondary">Week</button>
          <button className="secondary">Month</button>
        </div>
      </div>

      <div className="calendar">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
          <div className="day" key={d}>
            <b>{d}</b>

            {posts.slice(0, (i % 3) + 1).map((p) => (
              <div className="calPost" key={`${d}-${p.title}`}>
                <small>{p.time}</small>
                {p.title}
                <Badge>{p.status}</Badge>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Card>
  );
}

function Campaigns() {
  return (
    <div className="cards3">
      {campaigns.map((c) => (
        <Card key={c.name}>
          <h2>{c.name}</h2>
          <p>{c.platforms}</p>
          <b>{c.posts} posts</b>

          <div className="progress">
            <i style={{ width: c.progress + '%' }} />
          </div>

          <Badge>{c.status}</Badge>

          <button className="secondary full">Open Campaign</button>
        </Card>
      ))}
    </div>
  );
}

function LibraryPage() {
  return (
    <Card>
      <div className="sectionHead">
        <h2>Content Library</h2>
        <button className="primary">Repurpose Content</button>
      </div>

      <Table />
    </Card>
  );
}

function Templates() {
  return (
    <div className="cards4">
      {templates.map((t) => (
        <Card key={t}>
          <FileText />
          <h3>{t}</h3>
          <p>Use this AI template to create polished, platform-ready content.</p>
          <button className="secondary full">Use Template</button>
        </Card>
      ))}
    </div>
  );
}

function BrandVoice() {
  return (
    <div className="writer">
      <Card>
        <h2>Brand Profile</h2>

        <label>
          Brand Name
          <input defaultValue="DataScale AI" />
        </label>

        <label>
          Industry
          <input defaultValue="B2B SaaS / Data Engineering" />
        </label>

        <label>
          Audience
          <input defaultValue="CTOs, data leaders, founders" />
        </label>

        <label>
          Tone
          <textarea defaultValue="Clear, expert, practical, confident" />
        </label>

        <button className="primary full">Analyze Voice</button>
      </Card>

      <Card>
        <h2>Voice Rules</h2>

        <div className="suggestions">
          <p>Preferred: practical, expert, direct, founder-friendly.</p>
          <p>Banned: fluff, hype, vague claims, excessive emojis.</p>
          <p>Sentence style: short paragraphs with strong hooks.</p>
        </div>
      </Card>
    </div>
  );
}

function Analytics() {
  return (
    <div className="gridPage">
      <div className="stats">
        {[
          ['Impressions', '168K'],
          ['Engagement Rate', '7.8%'],
          ['Follower Growth', '+1,240'],
          ['CTR', '3.2%']
        ].map((x) => (
          <Card key={x[0]}>
            <span>{x[0]}</span>
            <b>{x[1]}</b>
          </Card>
        ))}
      </div>

      <Card className="wide chart">
        <h2>Engagement Over Time</h2>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={analytics}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area dataKey="impressions" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="wide chart">
        <h2>Engagement Rate</h2>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={analytics}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="engagement" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

function Team() {
  return (
    <Card>
      <div className="sectionHead">
        <h2>Team Workspace</h2>
        <button className="primary">Invite Member</button>
      </div>

      <table>
        <tbody>
          {[
            ['Sarah Khan', 'Admin', 'Active'],
            ['Ali Raza', 'Editor', 'Invited'],
            ['John Smith', 'Viewer', 'Active']
          ].map((r) => (
            <tr key={r[0]}>
              <td>
                <b>{r[0]}</b>
                <br />
                <small>{r[0].toLowerCase().replace(' ', '.')}@agency.com</small>
              </td>
              <td>{r[1]}</td>
              <td>
                <Badge>{r[2]}</Badge>
              </td>
              <td>
                <button className="ghost">Manage</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function Integrations() {
  return (
    <div className="cards4">
      {['LinkedIn', 'X/Twitter', 'Instagram', 'Mailchimp', 'ConvertKit', 'Notion', 'Slack', 'Zapier'].map((x, i) => (
        <Card key={x}>
          <Plug />
          <h3>{x}</h3>
          <p>{i < 2 ? 'Connected' : 'Connect to publish and sync content.'}</p>
          <button className={i < 2 ? 'secondary full' : 'primary full'}>
            {i < 2 ? 'Manage' : 'Connect'}
          </button>
        </Card>
      ))}
    </div>
  );
}

function Settings() {
  return (
    <Card>
      <h2>Workspace Settings</h2>

      <div className="settings">
        <label>
          Name
          <input defaultValue="Mohammad Hasnat" />
        </label>

        <label>
          Email
          <input defaultValue="hasnat.coder@gmail.com" />
        </label>

        <label>
          Timezone
          <input defaultValue="Asia/Karachi" />
        </label>

        <label>
          Default Platform
          <select>
            <option>LinkedIn</option>
            <option>X/Twitter</option>
          </select>
        </label>
      </div>

      <button className="primary">Save Changes</button>
    </Card>
  );
}

function App() {
  const [page, setPage] = useState('Dashboard');
  const [open, setOpen] = useState(false);

  const map = {
    Dashboard: <Dashboard />,
    'AI Writer': <AIWriter />,
    Calendar: <Calendar />,
    Campaigns: <Campaigns />,
    Library: <LibraryPage />,
    Templates: <Templates />,
    'Brand Voice': <BrandVoice />,
    Analytics: <Analytics />,
    Team: <Team />,
    Integrations: <Integrations />,
    Settings: <Settings />
  };

  return (
    <>
      <Sidebar page={page} setPage={setPage} open={open} setOpen={setOpen} />

      <main>
        <Header page={page} setOpen={setOpen} />
        {map[page]}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);