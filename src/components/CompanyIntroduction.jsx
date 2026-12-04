import photo from '../assets/logo/rikin-thakkar.jpg';
import { cardOwner, company } from '../data/company';
import Reveal from './Reveal';

export default function CompanyIntroduction() {
  return (
    <section aria-labelledby="company-name" className="relative px-5 text-center sm:px-7">
      {/* Profile photo badge overlaps the cover by half its height */}
      <div className="relative z-10 -mt-[50px] flex justify-center">
        <div className="h-[100px] w-[100px] overflow-hidden rounded-[26px] bg-white p-1 shadow-[0_0_0_1px_#3030300f,0_16px_36px_-14px_#30303073]">
          <img
            src={photo}
            alt={cardOwner.fullName}
            width="100"
            height="100"
            className="h-full w-full rounded-[22px] object-cover object-top"
          />
        </div>
      </div>

      <Reveal>
        <h1
          id="company-name"
          className="mt-3.5 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-ink min-[360px]:text-[27px] min-[390px]:text-[28px]"
        >
          {cardOwner.fullName}
        </h1>
        <p className="mt-1 text-[14.5px] font-medium tracking-[-0.01em] text-ink/75 min-[360px]:text-[15px]">
          {cardOwner.roleDisplay}
        </p>
        <p className="mx-auto mt-3 max-w-[34ch] text-[14.5px] leading-relaxed text-muted">{company.intro}</p>
      </Reveal>
    </section>
  );
}
