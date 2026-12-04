export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export const GITHUB_USERNAME = 'ASWINKUMAR-AE';
export const GITHUB_PROFILE_URL = 'https://github.com/ASWINKUMAR-AE/';

// Snapshot from https://github.com/users/ASWINKUMAR-AE/contributions (2025-11-30 to 2026-12-04, 472 total)
export const INITIAL_CONTRIBUTION_END_DATE = new Date(2026, 11, 4);

export const INITIAL_CONTRIBUTIONS: number[] = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 2, 0, 0, 7,
  1, 0, 0, 0, 0, 0, 2, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 5, 1, 2, 7, 1, 0,
  0, 4, 6, 0, 0, 19, 0, 0, 0, 12, 0, 0, 0, 0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 7, 4, 4, 1, 0, 12, 2, 0, 0, 12, 17, 21, 5, 1, 2, 2, 3, 0, 0, 0, 0, 1, 11,
  0, 0, 0, 0, 0, 0, 7, 0, 0, 55, 30, 2, 5, 0, 2, 6, 0, 0, 0, 0, 14, 0, 9, 2, 0,
  0, 0, 6, 15, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 2, 0, 0, 29, 5, 10, 14, 3, 3,
  1, 9, 11, 10, 1, 1, 0, 0, 1, 6, 2, 4,
];

export const INITIAL_REPOS: GitHubRepo[] = [
  { name: 'tours-gadi-website', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/tours-gadi-website', homepage: null, language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: '2026-12-02T07:53:06Z', fork: false },
  { name: 'whatsapp_automation-', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/whatsapp_automation-', homepage: null, language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: '2026-11-21T18:25:15Z', fork: false },
  { name: 'ZETHUB_PROOF', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ZETHUB_PROOF', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-11-21T03:33:05Z', fork: false },
  { name: 'marketing_os', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/marketing_os', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-11-14T06:35:47Z', fork: false },
  { name: 'AI-SYSTEM-TERMINAL', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/AI-SYSTEM-TERMINAL', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-11-07T12:02:27Z', fork: false },
  { name: 'aavin_aalumai', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/aavin_aalumai', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-11-01T19:23:30Z', fork: false },
  { name: 'ocr_aavin_email_service', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ocr_aavin_email_service', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-27T07:00:54Z', fork: false },
  { name: 'aavin_security_booking_count_', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/aavin_security_booking_count_', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-24T09:42:30Z', fork: false },
  { name: 'ocr_Tamil', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ocr_Tamil', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-24T08:38:11Z', fork: false },
  { name: 'Karuppu-Tours-Travels-', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/Karuppu-Tours-Travels-', homepage: null, language: 'TypeScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-19T14:02:31Z', fork: false },
  { name: 'ai_os', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ai_os', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-19T14:02:28Z', fork: false },
  { name: 'AAVIN_SMART_CATTLE_PASSPORT', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/AAVIN_SMART_CATTLE_PASSPORT', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-16T09:36:31Z', fork: false },
  { name: 'aavin', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/aavin', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-10T14:21:20Z', fork: false },
  { name: 'hacker_rank', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/hacker_rank', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T20:51:17Z', fork: false },
  { name: 'hosit_ai', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/hosit_ai', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T14:11:34Z', fork: false },
  { name: 'bio-data', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/bio-data', homepage: 'https://bio-data-liart.vercel.app', language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T14:10:49Z', fork: false },
  { name: 'browser-linux-studio', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/browser-linux-studio', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:19:55Z', fork: false },
  { name: 'profile-app', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/profile-app', homepage: 'https://profile-app-roan.vercel.app', language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:19:05Z', fork: false },
  { name: 'my_pro', description: 'ready to deploy', html_url: 'https://github.com/ASWINKUMAR-AE/my_pro', homepage: 'https://my-pro-flax.vercel.app', language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:18:32Z', fork: false },
  { name: 'mental-guide-flow', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/mental-guide-flow', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:17:55Z', fork: false },
  { name: 'my_pro11', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/my_pro11', homepage: 'https://saravana-seven.vercel.app', language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:16:59Z', fork: false },
  { name: 'zethub-car-wash-platform', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/zethub-car-wash-platform', homepage: null, language: 'TypeScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T09:16:08Z', fork: false },
  { name: 'hcl_tech', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/hcl_tech', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T09:15:00Z', fork: false },
  { name: 'databases', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/databases', homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:14:20Z', fork: false },
  { name: 'zethub_crm', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/zethub_crm', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:13:51Z', fork: false },
  { name: 'zethub_project_management', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/zethub_project_management', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:13:25Z', fork: false },
  { name: 'voice-invoice', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/voice-invoice', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:12:51Z', fork: false },
  { name: 'ZES', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ZES', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:12:27Z', fork: false },
  { name: 'VulnScan', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/VulnScan', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:11:50Z', fork: false },
  { name: 'drawingwithaswin', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/drawingwithaswin', homepage: null, language: 'SCSS', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:11:20Z', fork: false },
  { name: 'face_detection', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/face_detection', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:10:20Z', fork: false },
  { name: 'Object-Detect-Electron', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/Object-Detect-Electron', homepage: null, language: 'JavaScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:09:46Z', fork: false },
  { name: 'SIH', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/SIH', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:09:03Z', fork: false },
  { name: 'leed_code', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/leed_code', homepage: null, language: 'Python', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T09:08:30Z', fork: false },
  { name: 'AI_Farmer_Crop_Recommendation_System_', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/AI_Farmer_Crop_Recommendation_System_', homepage: null, language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T09:03:01Z', fork: false },
  { name: 'AI-Resume-Analyzer-Job-Matcher', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/AI-Resume-Analyzer-Job-Matcher', homepage: null, language: 'Python', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T08:45:11Z', fork: false },
  { name: 'fineguys', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/fineguys', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:44:08Z', fork: false },
  { name: 'CollegeSphere-main', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/CollegeSphere-main', homepage: null, language: 'JavaScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:43:39Z', fork: false },
  { name: 'portfolio', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/portfolio', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:39:27Z', fork: false },
  { name: 'xampp', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/xampp', homepage: null, language: 'PHP', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:37:01Z', fork: false },
  { name: 'vcet_website', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/vcet_website', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T08:36:10Z', fork: false },
  { name: 'Farmer_app', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/Farmer_app', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:35:03Z', fork: false },
  { name: 'tours-gadi', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/tours-gadi', homepage: null, language: 'TypeScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-10-02T08:32:34Z', fork: false },
  { name: 'AE-editor1', description: 'Ready to deploy', html_url: 'https://github.com/ASWINKUMAR-AE/AE-editor1', homepage: 'https://ae-editor1.vercel.app', language: 'Vue', stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:03:11Z', fork: false },
  { name: 'ashok-mp', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ashok-mp', homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2026-10-02T08:02:17Z', fork: false },
  { name: 'Far-reach', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/Far-reach', homepage: null, language: 'TypeScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-09-24T11:05:09Z', fork: false },
  { name: 'zethub', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/zethub', homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-09-21T16:25:17Z', fork: false },
  { name: 'ZET-HUB', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ZET-HUB', homepage: null, language: null, stargazers_count: 1, forks_count: 0, updated_at: '2026-09-11T09:50:22Z', fork: false },
  { name: 'YTA-ZETHUB', description: 'This is the official website project for Yellow Tree Academy, developed and maintained by Zethub. The site is designed to showcase our academic programs, courses, faculty, student success stories, and provide a seamless user experience for visitors seeking quality educational opportunities.', html_url: 'https://github.com/ASWINKUMAR-AE/YTA-ZETHUB', homepage: null, language: null, stargazers_count: 1, forks_count: 0, updated_at: '2026-09-11T09:50:20Z', fork: false },
  { name: 'wave_cabs_cms', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/wave_cabs_cms', homepage: null, language: null, stargazers_count: 1, forks_count: 0, updated_at: '2026-09-11T09:50:15Z', fork: false },
  { name: 'HOSIT', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/HOSIT', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-09-11T09:49:53Z', fork: false },
  { name: 'AI_healthcare_HOSIT', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/AI_healthcare_HOSIT', homepage: null, language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2026-09-11T09:49:48Z', fork: false },
  { name: 'open-source-for-intern', description: 'A beginner-friendly open-source project built with Python and Streamlit to help students practice functions, tasks, Git, GitHub, and pull request workflow step by step.', html_url: 'https://github.com/ASWINKUMAR-AE/open-source-for-intern', homepage: 'https://open-source-for-intern.onrender.com/', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-01T11:25:59Z', fork: true },
  { name: 'find_sqr', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/find_sqr', homepage: null, language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-01T09:47:05Z', fork: false },
  { name: 'ola', description: 'Ready to Deploy', html_url: 'https://github.com/ASWINKUMAR-AE/ola', homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2025-05-13T16:55:29Z', fork: false },
  { name: 'aswin_forge_10', description: 'this is for the example', html_url: 'https://github.com/ASWINKUMAR-AE/aswin_forge_10', homepage: null, language: 'Roff', stargazers_count: 0, forks_count: 0, updated_at: '2025-03-24T10:46:18Z', fork: false },
  { name: 'forge_code', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/forge_code', homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2025-03-24T10:12:18Z', fork: false },
  { name: 'ai_blind', description: null, html_url: 'https://github.com/ASWINKUMAR-AE/ai_blind', homepage: null, language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: '2025-02-12T03:46:36Z', fork: false },
  { name: 'sharathi', description: 'This website about my Resume', html_url: 'https://github.com/ASWINKUMAR-AE/sharathi', homepage: 'https://sarathi-theta.vercel.app', language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: '2024-10-01T12:46:08Z', fork: false },
  { name: 'AE-Editor', description: 'Ready to Deploy', html_url: 'https://github.com/ASWINKUMAR-AE/AE-Editor', homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2024-09-23T09:33:08Z', fork: false },
];
