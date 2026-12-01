import { BubbleMenuClient as BubbleMenu } from '@/components/ClientComponents';
import { HomeTemplate } from '@/components/templates/HomeTemplate/HomeTemplate';
import { Footer } from '@/components/organisms/Footer/Footer';
import { Logo } from '@/components/atoms/Logo/Logo';
import { navItems } from '@/data';

export default function Home() {
  return (
    <>
      <BubbleMenu
        logo={<Logo />}
        items={navItems}
        menuAriaLabel="Toggle navigation"
        menuBg="#18181b"
        menuContentColor="#fafafa"
        useFixedPosition={true}
        animationEase="power3.out"
        animationDuration={0.4}
        staggerDelay={0.06}
      />
      <HomeTemplate />
      <Footer />
    </>
  );
}
