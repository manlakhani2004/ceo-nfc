import CardShell from '../components/CardShell';
import CompanyHeader from '../components/CompanyHeader';
import CompanyIntroduction from '../components/CompanyIntroduction';
import ContactActions from '../components/ContactActions';
import SocialLinks from '../components/SocialLinks';
import CompanyNavigation from '../components/CompanyNavigation';
import ProductShowcase from '../components/ProductShowcase';
import usePageTitle from '../utils/usePageTitle';

/**
 * The NFC business card. Order follows what a visitor needs first:
 * who we are → save/contact → explore → products → social.
 */
export default function CompanyNfcCard() {
  usePageTitle(null);
  return (
    <CardShell>
      <CompanyHeader />
      <CompanyIntroduction />
      <ContactActions />
      <CompanyNavigation />
      <ProductShowcase />
      <SocialLinks />
    </CardShell>
  );
}
