export default function Contact() {
  return (
    <div id="contact" className="section section--sub">
      <div className="
      container
      flex flex-col gap-13
      lg:flex-row lg:justify-between lg:items-end
      ">
        <div className="flex flex-col gap-4 lg:gap-8">
          {/* タイトル */}
          <h1 className="title">Contact</h1>

          {/* リード文 */}
          <p className="text-lg text-lg-leading-loose">
            右記の電話番号 / メールアドレスから<br className="hidden lg:block" />
            お気軽にご連絡ください。
            </p>
        </div>

        {/* 電話番号 / E-mail */}
        <div className="flex flex-col gap-8 lg:gap-11">
          <p className="
            tel-email
            inline-block
            lg:w-150
            border-b border-solid 
            border-var(--color-text-white)
            pl-3 pb-3
            lg:pl-6 lg:pb-6
            "
            >
              080-3824-0032
          </p>
          <p className="
          tel-email
          inline-block
          lg:w-150
          border-b border-solid 
          border-var(--color-text-white)
          pl-3 pb-3
          lg:pl-6 lg:pb-6
          break-all
          "
          >
            momoka.mishima0302@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
}
