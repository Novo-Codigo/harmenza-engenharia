import { AboutBlock } from '@/components/AboutBlock'
import { ClientsStrip } from '@/components/ClientsStrip'
import { CtaBanner } from '@/components/CtaBanner'
import { Hero } from '@/components/Hero'
import { ProjectsGallery } from '@/components/ProjectsGallery'
import { ProofNumbers } from '@/components/ProofNumbers'
import { ServiceDetails } from '@/components/ServiceDetails'
import { ServicesCards } from '@/components/ServicesCards'
import { ctaBanners } from '@/lib/site-config'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientsStrip />
      <ProofNumbers />
      <ServicesCards />
      <AboutBlock />
      <ServiceDetails />
      <CtaBanner {...ctaBanners.home} />
      <ProjectsGallery />
    </>
  )
}
