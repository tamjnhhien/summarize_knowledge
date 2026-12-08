/** Các ga trên lộ trình học, theo thứ tự. */
export const stations = [
  { id: 'linux', name: 'Linux cơ bản' },
  { id: 'shell', name: 'Shell Script' },
  { id: 'go', name: 'Lập trình Go' },
  { id: 'git', name: 'Git' },
  { id: 'docker', name: 'Docker' },
  { id: '12f', name: '12-Factor App' },
  { id: 'k8s', name: 'Kubernetes' },
  { id: 'cicd', name: 'CI/CD' },
  { id: 'iac', name: 'Terraform, IaC' },
] as const;

/** Khóa chưa chuyển sang khung mới: phục vụ bằng trang cũ trong public/legacy. */
export const legacyCourses = [
  {
    id: 'linux', station: 'linux', fullName: 'Linux Basics Course & Labs', instructors: 'Michael Forrester, Mumshad Mannambeth',
    source: 'KodeKloud', lessons: 46, level: 'Người mới', category: 'Linux và tự động hóa',
    summary: 'Học Linux qua câu chuyện thực tập sinh Bob có 3 tuần trước buổi demo: lệnh cơ bản, kernel, gói, vi, DNS, routing, quyền, SSH, iptables, cron, systemd, phân vùng, LVM; có công cụ thử chmod và cron.',
    tags: ['Linux', 'Ubuntu', 'systemd', 'Bảo mật'], file: 'legacy/linux.html',
  },
  {
    id: 'golang', station: 'go', fullName: 'Golang cho người mới', instructors: 'Priyanka Yadav',
    source: 'KodeKloud', lessons: 49, level: 'Người mới', category: 'Lập trình',
    summary: 'Nền tảng Go qua 8 chương: kiểu dữ liệu, biến, toán tử, điều khiển luồng, array/slice/map, hàm, con trỏ, struct/method/interface; có phòng thí nghiệm slice bấm thử được.',
    tags: ['Go', 'Lập trình', 'Slice', 'Interface'], file: 'legacy/golang.html',
  },
  {
    id: 'shell', station: 'shell', fullName: 'Shell Scripts for Beginners', instructors: 'Mumshad Mannambeth, Vijin Palazhi',
    source: 'KodeKloud', lessons: 17, level: 'Người mới', category: 'Linux và tự động hóa',
    summary: 'Viết script Bash từ con số 0 qua dự án phóng tên lửa: biến, tham số, if, for, while, case, hàm, exit code; kết thúc bằng dự án triển khai web bán hàng LAMP trên CentOS.',
    tags: ['Bash', 'Linux', 'Tự động hóa', 'LAMP'], file: 'legacy/shell.html',
  },
  {
    id: '12factor', station: '12f', fullName: '12-Factor App', instructors: 'Mumshad Mannambeth',
    source: 'KodeKloud', lessons: 15, level: 'Fresher trở lên', category: 'Kiến trúc và vận hành ứng dụng',
    summary: '12 nguyên tắc xây ứng dụng cloud-native qua câu chuyện một app Flask đếm lượt truy cập dùng Redis, kèm đối chiếu với Docker, Kubernetes và CI/CD.',
    tags: ['Cloud-native', 'Docker', 'Kubernetes', 'Flask'], file: 'legacy/12factor.html',
  },
];

/** Tài liệu liên quan nằm ngoài trang web này. */
export const resources = [
  { title: '90 Ngày DevOps', desc: 'Tóm tắt repo 90DaysOfDevOps theo từng ngày', url: 'https://claude.ai/artifact/7GDLgoMqG2kKuarkSi2dhh' },
  { title: 'Lộ trình DevOps 6 tháng', desc: 'Kế hoạch học theo tháng', url: 'https://claude.ai/artifact/6R4dhz4rfDGeYZ6j5iaHn9' },
  { title: 'Bài tập dự án giai đoạn 1', desc: 'DevOps từ zero', url: 'https://claude.ai/artifact/R5aVFr9Cf9pSfqJz6v2WwF' },
  { title: 'Bài tập dự án giai đoạn 2', desc: 'Ôn phỏng vấn DevOps', url: 'https://claude.ai/artifact/YHNZMQopxzmTcej8oQbXRa' },
];
