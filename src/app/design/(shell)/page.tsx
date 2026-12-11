'use client';

import { Suspense, type ComponentType } from 'react';
import { useSearchParams } from 'next/navigation';
import AvatarGuide from '../AvatarGuide';
import BadgeGuide from '../BadgeGuide';
import BottomCTAGuide from '../BottomCTAGuide';
import CTAGuide from '../CTAGuide';
import ButtonGuide from '../ButtonGuide';
import GnbGuide from '../GnbGuide';
import InputGuide from '../InputGuide';
import StepperGuide from '../StepperGuide';
import TermsAgreementGuide from '../TermsAgreementGuide';
import SignUpFlow from '../SignUpFlow';
import FooterGuide from '../FooterGuide';
import FloatingCTAGuide from '../FloatingCTAGuide';
import TableGuide from '../TableGuide';
import DropdownGuide from '../DropdownGuide';
import CheckboxGuide from '../CheckboxGuide';
import LoginGuide from '../LoginGuide';
import ModalGuide from '../ModalGuide';
import LogoGuide from '../LogoGuide';
import ColorGuide from '../ColorGuide';
import FontGuide from '../FontGuide';
import DesignMdGuide from '../DesignMdGuide';
import DesignDraftV01Guide from '../DesignDraftV01Guide';

const GUIDE_PAGES: Record<string, ComponentType> = {
  logo: LogoGuide,
  'color-guide': ColorGuide,
  font: FontGuide,
  'design-md': DesignMdGuide,
  'design-draft-v01': DesignDraftV01Guide,
  gnb: GnbGuide,
  avatar: AvatarGuide,
  badge: BadgeGuide,
  button: ButtonGuide,
  input: InputGuide,
  dropdown: DropdownGuide,
  'bottom-cta': BottomCTAGuide,
  cta: CTAGuide,
  'floating-cta': FloatingCTAGuide,
  stepper: StepperGuide,
  'terms-agreement': TermsAgreementGuide,
  'sign-up-flow': SignUpFlow,
  footer: FooterGuide,
  table: TableGuide,
  checkbox: CheckboxGuide,
  login: LoginGuide,
  modal: ModalGuide,
};

function DesignGuideContent() {
  const searchParams = useSearchParams();
  const guide = searchParams.get('guide') ?? 'button';
  const GuidePage = GUIDE_PAGES[guide] ?? ButtonGuide;

  return <GuidePage />;
}

export default function DesignPage() {
  return (
    <Suspense fallback={null}>
      <DesignGuideContent />
    </Suspense>
  );
}
