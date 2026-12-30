import { useEffect, useState } from "react";
import graduationArtwork from "../Xanh Lá Thư Mời Tham Gia Lễ Tốt Nghiệp.png";

function Ornament({ bottom = false }) {
  return (
    <svg
      className={`ornament ${bottom ? "ornament-bottom" : "ornament-top"}`}
      viewBox="0 0 360 76"
      aria-hidden="true"
    >
      {bottom ? (
        <>
        </>
      ) : (
        <>
        </>
      )}
    </svg>
  );
}

function InvitationCard({ recipient }) {
  const recipientName = recipient || "bạn";
  const [typedName, setTypedName] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const characters = Array.from(recipientName);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedName(recipientName);
      setIsTyping(false);
      return;
    }

    let characterIndex = 0;
    setTypedName("");
    setIsTyping(true);

    const typingTimer = window.setInterval(() => {
      characterIndex += 1;
      setTypedName(characters.slice(0, characterIndex).join(""));

      if (characterIndex >= characters.length) {
        window.clearInterval(typingTimer);
        setIsTyping(false);
      }
    }, 75);

    return () => window.clearInterval(typingTimer);
  }, [recipientName]);

  return (
    <section
      className="invitation-card relative w-full max-w-[660px] px-6 py-10 text-center sm:px-[54px] sm:py-[52px]"
      aria-labelledby="invitation-title"
    >
      <Ornament />
      <p className="min-h-6 pb-[4px] text-base font-bold uppercase tracking-[0.16em] sm:text-lg">
        Thân mời
      </p>
      <h1
        id="invitation-title"
        aria-label={recipientName}
        className="my-0 -mb-[7px] break-words font-script text-[44px] font-normal leading-[1.22] text-[#5d5c58] [text-shadow:0_3px_18px_rgb(93_88_77_/_8%)] sm:text-[70px]"
      >
        <span className={isTyping ? "recipient-name is-typing" : "recipient-name"}>
          {typedName}
        </span>
      </h1>
      <p className="m-0 text-base tracking-[0.02em] sm:text-xl sm:tracking-[0.04em]">
        Đến dự lễ tốt nghiệp của mình
      </p>

      <div className="mx-auto my-[18px] flex w-full max-w-[310px] items-center gap-[13px] text-[#b5a27d]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b5a27d]" />
        <i className="text-base not-italic">✦</i>
        <span className="h-px flex-1 bg-gradient-to-r from-[#b5a27d] to-transparent" />
      </div>

      <p className="mx-auto my-0 max-w-[420px] text-base leading-[1.5] text-[#686761] sm:text-lg">
        Sau những tháng ngày nỗ lực và trưởng thành, mình rất vui khi được chia
        sẻ khoảnh khắc đặc biệt này cùng bạn. Sự hiện diện của bạn sẽ khiến ngày
        hôm ấy trở nên trọn vẹn hơn.
      </p>

      <div className="mt-[23px]">
        <p className="m-0 text-base font-bold tracking-[0.02em] sm:text-[22px] sm:tracking-[0.08em]">
          Ngày <span className="px-[5px] text-[#b5a27d]">|</span> 10 tháng 1 2027
        </p>
        <p className="mt-[7px] text-base tracking-[0.04em] sm:text-lg sm:tracking-[0.06em]">Thời gian sẽ được báo sau nhé</p>
      </div>

       <div className="mx-auto my-[18px] flex w-full max-w-[310px] items-center gap-[13px] text-[#b5a27d]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b5a27d]" />
        <i className="text-[15px] not-italic">✦</i>
        <span className="h-px flex-1 bg-gradient-to-r from-[#b5a27d] to-transparent" />
      </div>

      <div className="mt-[17px] flex items-center justify-center gap-2 text-[#686761]">
        <p className="m-0 text-lg font-bold sm:text-[24px]">Đại học Nguyễn Tất Thành</p>
      </div>
      <div>
        <p className="mx-auto mt-[10px] max-w-[420px] px-2 text-base leading-relaxed sm:text-lg">300A Nguyễn Tất Thành, Phường Xóm Chiếu, TP. Hồ Chí Minh</p>
      </div>
      <Ornament bottom />
    </section>
  );
}

function CongratulationsPanel() {
  return (
    <section className="message-panel" aria-labelledby="congratulations-title">
      <h2 id="congratulations-title" className="message-title">
        Happy Graduation
      </h2>
      <img
        className="diploma-art"
        src={graduationArtwork}
        alt="Mũ tốt nghiệp và bằng tốt nghiệp cuộn có nơ đỏ"
      />
      <p className="message-contact">Liên hệ để được hỗ trợ 0763535338 (Mr. Tân)</p>
    </section>
  );
}

function Personalizer() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [fallbackUrl, setFallbackUrl] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const personalizedUrl = new URL(window.location.href);
    personalizedUrl.searchParams.set("to", trimmedName);
    const url = personalizedUrl.toString();

    try {
      await navigator.clipboard.writeText(url);
      setFallbackUrl("");
      setStatus(`Đã sao chép link thiệp gửi ${trimmedName}.`);
    } catch {
      setFallbackUrl(url);
      setStatus("Không thể tự sao chép. Bạn có thể chọn và sao chép link bên dưới:");
    }
  }

  return (
    <section
      className="mt-8 w-full max-w-[590px] border border-[#b5a27d]/[0.38] bg-[#f8f7f2]/[0.94] px-4 py-4 shadow-[0_14px_34px_rgb(56_51_42_/_12%)] sm:mt-[38px] sm:px-[22px] sm:py-[19px]"
      aria-label="Tạo thiệp cá nhân"
    >
      <p className="mb-[11px] mt-0 text-center text-base text-[#65645f] sm:text-[17px]">
        Gửi thiệp riêng cho từng người
      </p>
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="guest-name"
          className="mb-1 block text-base text-[#74736e]"
        >
          Tên bạn của bạn
        </label>
        <div className="flex flex-col gap-[9px] sm:flex-row">
          <input
            id="guest-name"
            name="guest"
            type="text"
            maxLength={60}
            autoComplete="name"
            placeholder="Ví dụ: Minh Anh"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="min-w-0 flex-1 rounded-[2px] border border-[#c9c3b7] bg-[#fbfaf7] px-3 py-[10px] text-base text-[#5d5c58] placeholder:text-[#96938b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5a27d] sm:text-[17px]"
          />
          <button
            type="submit"
            className="min-h-[43px] rounded-[2px] border border-[#b5a27d] bg-gradient-to-br from-[#c9b88f] to-[#ad986e] px-[15px] py-[10px] text-base text-[#fffefa] transition duration-150 hover:-translate-y-px hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5a27d] sm:flex-none sm:text-[17px]"
          >
            Tạo link mời
          </button>
        </div>
      </form>
      <p className="mb-0 mt-2 min-h-[18px] text-sm text-[#65645f] sm:text-[15px]" aria-live="polite">
        {status}
      </p>
      {fallbackUrl && (
        <input
          aria-label="Link thiệp cá nhân"
          readOnly
          value={fallbackUrl}
          onFocus={(event) => event.currentTarget.select()}
          className="mt-1 w-full rounded-[2px] border border-[#c9c3b7] bg-[#fbfaf7] px-3 py-2 text-base text-[#5d5c58]"
        />
      )}
      <p className="mb-0 mt-[3px] text-center text-sm leading-[1.45] text-[#88847b]">
        Mỗi link sẽ hiển thị tên người nhận. Hãy đăng trang web lên mạng để gửi
        link cho bạn bè.
      </p>
    </section>
  );
}

export default function App() {
  const [isOpening, setIsOpening] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const recipient = new URLSearchParams(window.location.search)
    .get("to")
    ?.trim();

  function handleEnvelopeAnimationEnd(event) {
    if (event.animationName === "envelope-exit") {
      setShowInvitation(true);
    }
  }

  useEffect(() => {
    document.title = recipient
      ? `Thiệp mời tốt nghiệp gửi ${recipient}`
      : "Thiệp mời tốt nghiệp";
  }, [recipient]);

  return (
    <main className="page relative isolate grid min-h-screen place-items-center overflow-hidden px-5 py-9 sm:px-6 sm:pb-7 sm:pt-16">
      <div className="stars pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="curtain curtain-left pointer-events-none absolute -z-10" aria-hidden="true" />
      <div className="curtain curtain-right pointer-events-none absolute -z-10" aria-hidden="true" />
      {showInvitation ? (
        <div className="relative z-10 flex w-full flex-col items-center invitation-reveal">
          <div className="invitation-spread">
            <CongratulationsPanel />
            <InvitationCard recipient={recipient} />
          </div>
          {!recipient && <Personalizer />}
          <footer className="mt-[22px] text-center text-base tracking-[0.04em] text-[#807665] sm:text-[20px]">
            Mong được gặp bạn trong ngày đặc biệt này ✨
          </footer>
        </div>
      ) : (
        <div className="envelope-intro relative z-10">
          <button
            type="button"
            className={`envelope-button${isOpening ? " is-opening" : ""}`}
            onClick={() => setIsOpening(true)}
            onAnimationEnd={handleEnvelopeAnimationEnd}
            aria-label="Mở thư mời tốt nghiệp"
            disabled={isOpening}
          >
            <span className="envelope-art" aria-hidden="true">
              <span className="envelope-letter">
                <span className="letter-heading">THƯ MỜI</span>
                <span className="letter-rule" />
                <span className="letter-rule short" />
              </span>
              <span className="envelope-back" />
              <span className="envelope-front" />
              <span className="envelope-flap" />
              <span className="envelope-seal">✦</span>
            </span>
            <span className="envelope-label">Mở thư</span>
          </button>
        </div>
      )}
    </main>
  );
}
