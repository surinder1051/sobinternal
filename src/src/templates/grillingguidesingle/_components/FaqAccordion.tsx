import React from 'react';
import { Accordion, AccordionItem, AccordionHeader, AccordionPanel } from "@dxp-feed/ui/Accordion";
import { SiteContainer } from '@/components/Container';
import { Box } from '@dxp-feed/ui/Box';
import { Text } from '@dxp-feed/ui/Text';
 
export default function FaqAccordion() {
 
    const FaqAccordion = [
        {
            title: "Internal Temperature",
            textdescription: "Medium-rare 63°C (145°F), medium 71°C (160°F), well-done 77°C (170°F)",
            
        },
        {
            title: "Grilling Tips",
            textdescription: "Medium-rare 63°C (145°F), medium 71°C (160°F), well-done 77°C (170°F)",
            
        },
        {
            title: "What to look for",
            textdescription: "Medium-rare 63°C (145°F), medium 71°C (160°F), well-done 77°C (170°F)",
            
        },
        {
            title: "Myth",
            textdescription: "Medium-rare 63°C (145°F), medium 71°C (160°F), well-done 77°C (170°F)",
            
        },
       
    ];
 
 
    return (
        <SiteContainer>
        <Box as="section" className="faq-accordion max-w-[1196px] w-full m-auto pb-6 2md:pb-8">
                <Text as="h2" className="text-xl 2xs:text-2xl font-sans mb-6">
                    Frequently Asked Questions
                </Text>
                <Accordion>
                    {FaqAccordion.map((winner, index) => (
                        <AccordionItem key={index} id={`item-${index}`} className='last:!border-b'>
                            <AccordionHeader id={`item-${index}`} className='font-bold text-base lgs:py-6 py-4 !px-0 text-[--grey950]'>
                                {winner.title}
                            </AccordionHeader>
                            <AccordionPanel id={`item-${index}`} className='accordion-panel [&>div]:px-0 [&>div]:pt-0'>
                                <Box as="div" className="">
                                   <Text as="p">{winner.textdescription}
                                   </Text>
                                </Box>
 
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
        </Box>
        </SiteContainer>
    )
}