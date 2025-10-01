import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, Box, Button, SlidePanel, Text } from "@dxp-feed/ui";

const MobileFilter: React.FC<any> = ({ isPanelOpen, setShowFiltersInMobileScreen, renderFilters, handleRemoveFilter, isDisabled }) => {

    return (
        <SlidePanel
            side="right"
            isOpen={isPanelOpen}
            className="w-full"
        >
            <Box as="div" className="p-0">
                <Box
                    as="div"
                    className="relative top-0 left-0 right-0 bg-white z-[2]"
                >
                    <Box
                        as="div"
                        className="flex items-center justify-between p-6 border-b-1	border-b border-neutral200"
                    >
                        <Box as="div">
                            <Box
                                as="div"
                                className="text-base text-black font-bold"
                            >
                                Filters
                            </Box>
                        </Box>
                        <Button
                            className="text-gray-500 font-bold text-lg"
                            onClick={() => setShowFiltersInMobileScreen(false)}
                            aria-label="Close modal"
                            variant="icon"
                            size="none"
                        >
                            <Text as="span" className="icon-close text-neutral900 text-[14px]" />
                        </Button>
                    </Box>

                    <Accordion
                        className="flex flex-col gap-6 lg:gap-4 border-b border-grey350 "
                        multiplePanelOpen={true}
                        defaultActiveKey={`item-`}
                    >
                        <AccordionItem id={`item-`} key={`item-`} className=" px-6 mt-4 inline-block">
                            <AccordionHeader
                                id={`item-`}
                                className="font-bold !px-0 pt-0 pb-2 text-[16px] lg:text-[14px] group [&_.demo-icon]:w-6 [&_.demo-icon]:h-6 [&_.demo-icon]:flex [&_.demo-icon]:items-center [&_.demo-icon]:justify-center"
                            >
                                <Text as="span" className="font-bold">{"Offer Types"}</Text>
                            </AccordionHeader>
                            <AccordionPanel
                                id={`item-`}
                                className=" [&>div]:pl-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-0 [&>div]:pb-2 lg:[&>div]:py-2 [&>div]:border-t [&>div]:border-none lg:[&>div]:border-grey350 [&>div]:overflow-x-hidden [&>div]:overflow-y-auto [&>div]:max-h-[280px] [&>div]:scroll-bar-grey"
                            >
                                <div id={`item-`}></div>
                                {renderFilters()}
                            </AccordionPanel>
                        </AccordionItem>
                    </Accordion>
                </Box>


            </Box>
            <Box as="div" className="absolute lg:relative bottom-0 left-0 right-0 bg-brandWhite lg:bg-transparent lg:hover:bg-transparent lg:focus:bg-transparent p-6 lg:px-3 py-[30px] lg:py-0 flex flex-col gap-2 justify-center items-center md:justify-start md:items-start shadow-[0px_-10px_12px_-8px_rgba(0,0,0,0.10)] lg:shadow-none">
            <Button
                variant="icon"
                size="none"
                disabled={isDisabled}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleRemoveFilter();
                    }
                }}
                onClick={handleRemoveFilter} // Remove filters on click
                className={` font-bold px-1 text-[14px] mt-4  text-center text-brandSecondary lg:text-left underline lg:no-underline h-10 flex items-center justify-center lg:justify-start w-full ${true
                        ? "bg-red p-0 before:bg-transparent hover:bg-transparent"
                        : ""
                    }`}
                aria-label="Clear All"
            >
                {"Clear All"}
            </Button>
            </Box>
        </SlidePanel>
    )
}

export default MobileFilter;
