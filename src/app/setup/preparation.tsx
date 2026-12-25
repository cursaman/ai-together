import { ToolCheck } from "./checklist";
import StudioIcon from "../studio-icon";
import styles from "./setup.module.css";

const programs = [
  {
    name: "Google Chrome", tag: "브라우저", use: "홈페이지와 가입 인증 메일을 확인합니다. 이미 설치되어 있으면 그대로 사용하세요.",
    links: [["Chrome 다운로드", "https://www.google.com/intl/ko/chrome/"]],
    windows: "내려받은 ChromeSetup.exe를 실행하고 설치가 끝나면 Chrome을 여세요.",
    mac: "googlechrome.dmg를 열고 Chrome 아이콘을 응용 프로그램 폴더로 옮기세요.",
    check: "Chrome에서 이 안내 페이지와 이메일 받은편지함이 열리면 됩니다.",
  },
  {
    name: "ChatGPT 데스크톱 · Codex", tag: "AI 제작", use: "ChatGPT로 사이트를 기획하고 Codex로 실습 폴더의 코드를 작성하고 수정합니다.",
    links: [["데스크톱 앱 다운로드", "https://chatgpt.com/download/"], ["Codex 공식 안내", "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"]],
    windows: "공식 페이지에서 Windows용 앱을 선택하고 안내에 따라 설치한 뒤 시작 메뉴에서 ChatGPT를 여세요.",
    mac: "Mac용 앱을 선택하고 설치 안내에 따라 응용 프로그램에 추가한 뒤 실행하세요.",
    check: "ChatGPT 계정으로 로그인하고 Codex를 선택하세요. 기존 Codex 앱은 먼저 업데이트하세요. 메뉴가 보이지 않으면 앱 버전과 계정만 확인하고 수업에서 알려 주세요.",
  },
  {
    name: "Git", tag: "변경 이력", use: "작업한 파일의 버전을 기록합니다. GitHub 계정과 별개로 노트북에서 사용하는 프로그램입니다.",
    links: [["Windows용 Git", "https://git-scm.com/install/windows"], ["Mac용 Git", "https://git-scm.com/install/mac"]],
    windows: "먼저 아래 명령으로 설치 여부를 확인하세요. 없다면 PC에 맞는 설치 프로그램을 받아 기본 옵션으로 설치하고 터미널을 다시 여세요.",
    mac: "먼저 아래 명령으로 확인하세요. 설치 요청이 뜨면 안내를 따르세요. 필요하면 터미널에서 xcode-select --install 을 실행해 명령어 도구를 설치하세요.",
    commands: ["git --version"], check: "git version 뒤에 버전 번호가 보이면 준비 완료입니다.",
  },
  {
    name: "Node.js · npm", tag: "프로젝트에 따라", use: "Next.js 등으로 만든 사이트를 내 노트북에서 실행할 때 사용합니다. 기존 프로젝트가 있다면 요구 버전을 먼저 확인하세요.",
    links: [["Node.js 다운로드", "https://nodejs.org/en/download"]],
    windows: "새 실습 프로젝트라면 LTS(장기 지원) 버전의 Windows 설치 파일(.msi)을 선택해 설치하세요.",
    mac: "새 실습 프로젝트라면 LTS 버전의 macOS 설치 파일(.pkg)을 받아 설치하세요.",
    commands: ["node -v", "npm -v"], check: "터미널을 새로 열어 두 명령을 한 줄씩 실행하세요. 둘 다 버전 번호가 나오면 됩니다.",
  },
  {
    name: "Visual Studio Code", tag: "선택", use: "파일과 코드를 직접 열어 보고 싶을 때 쓰는 편집기입니다. 첫 수업 전에 꼭 설치할 필요는 없습니다.",
    links: [["VS Code 다운로드", "https://code.visualstudio.com/download"]],
    windows: "Windows 항목에서 PC에 맞는 User Installer를 내려받아 설치하세요.",
    mac: "Mac 항목에서 Universal 버전을 받아 압축을 풀고 앱을 응용 프로그램 폴더로 옮기세요.",
    check: "앱에서 파일 → 폴더 열기를 선택해 빈 실습 폴더가 보이는지 확인하세요.",
  },
];

const optional = [
  ["카카오톡 PC", "수업 자료를 PC로 옮길 때", "https://www.kakaocorp.com/page/service/service/KakaoTalk"],
  ["GitHub Desktop", "화면에서 변경 파일을 비교하고 저장할 때", "https://desktop.github.com/download/"],
  ["Squoosh", "브라우저에서 사진 용량을 줄일 때", "https://squoosh.app/"],
  ["네이버 QR코드", "공개한 홈페이지 주소를 QR코드로 만들 때", "https://qr.naver.com/"],
  ["Postman", "중급에서 API 요청과 응답을 시험할 때", "https://www.postman.com/downloads/"],
];

const accounts = [
  ["Google", "이메일 인증", "수업에 쓸 계정으로 로그인하고 Gmail 받은편지함을 확인하세요. 인증 메일이 안 보이면 스팸함도 살펴보세요.", "https://accounts.google.com/"],
  ["ChatGPT", "기획과 제작", "데스크톱 앱과 같은 계정으로 로그인하세요. ‘작은 꽃집 홈페이지에 어떤 메뉴가 필요할까?’처럼 첫 질문을 보내 보세요.", "https://chatgpt.com/"],
  ["GitHub", "소스 보관", "기존 계정이 있으면 로그인만 확인하세요. 처음이라면 가입하고 이메일 인증까지 마치세요. 저장소는 수업에서 만듭니다.", "https://github.com/"],
  ["Vercel", "홈페이지 공개", "GitHub 계정으로 가입하거나 기존 계정으로 로그인하세요. 저장소 접근 권한과 배포 설정은 수업에서 함께 확인합니다.", "https://vercel.com/signup"],
  ["네이버", "검색 등록 단계", "사이트 소유 확인에 사용할 네이버 계정으로 서치어드바이저에 로그인하세요. 사이트 등록은 공개 주소가 정해진 뒤 진행합니다.", "https://searchadvisor.naver.com/"],
  ["Supabase", "중급 선택", "로그인이나 데이터 저장이 필요한 경우에만 계정을 확인하세요. 프로젝트 생성과 권한 설정은 수업에서 진행합니다.", "https://supabase.com/dashboard"],
];

export default function Preparation() {
  return <>
    <section id="tools" aria-labelledby="tools-title">
      <h2 id="tools-title"><StudioIcon name="laptop" /> 프로그램 설치 안내</h2>
      <p>수업에 가져올 노트북에서 공식 사이트를 여세요. Windows와 Mac 중 내 컴퓨터에 맞는 안내만 따라 하시면 됩니다.</p>
      <aside className={styles.tip}>
        <strong>설치 확인 명령은 어디에 입력하나요?</strong>
        <p>Windows는 시작 메뉴에서 ‘명령 프롬프트’를, Mac은 Spotlight에서 ‘터미널’을 검색해 여세요. 아래 명령을 한 줄씩 입력하고 Enter를 누르세요.</p>
      </aside>
      {programs.map(({ name, tag, use, links, windows, mac, commands, check }) => (
        <article key={name} className={styles.program}>
          <h3>{name} <small>{tag}</small></h3>
          <p>{use}</p>
          <ToolCheck name={name} />
          <div className={styles.downloads}>
            {links.map(([label, url]) => <a href={url} key={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}
          </div>
          <details>
            <summary>{name} 설치 방법과 완료 확인</summary>
            <dl>
              <dt>Windows</dt><dd>{windows}</dd>
              <dt>Mac</dt><dd>{mac}</dd>
              <dt>설치 확인</dt><dd>{commands?.map(cmd => <code key={cmd}>{cmd}</code>)}{check}</dd>
            </dl>
          </details>
        </article>
      ))}
    </section>
    <section id="optional" aria-labelledby="optional-title">
      <h2 id="optional-title">필요할 때만 쓰는 도구</h2>
      <p>수업 전에 설치할 필요는 없습니다. Squoosh와 네이버 QR코드는 브라우저에서 이용하세요.</p>
      {optional.map(([name, use, url]) => <article className={styles.extra} key={name}>
        <div><a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a><p>{use}</p></div>
        <ToolCheck name={name} />
      </article>)}
    </section>
    <section id="accounts" aria-labelledby="accounts-title">
      <h2 id="accounts-title"><StudioIcon name="globe" /> 웹에서 준비하는 계정</h2>
      <p>아래 서비스는 브라우저에서 확인할 수 있어요. 이미 계정이 있다면 새로 가입하지 않아도 됩니다. 비밀번호와 인증 코드는 본인이 직접 입력하세요.</p>
      <div className={styles.accounts}>
        {accounts.map(([name, tag, description, url]) => <article key={name}>
          <h3>{name} <small>{tag}</small></h3>
          <p>{description}</p>
          <a href={url} target="_blank" rel="noopener noreferrer">{name} 열기 ↗</a>
        </article>)}
      </div>
    </section>
  </>;
}
