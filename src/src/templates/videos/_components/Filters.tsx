"use client";
import React from "react";
import { Select } from "@dxp-feed/ui/Select";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
const Filters = ({ onSortChange }: any) => {
  const options = [
    {
      optionname: "Alphabetical: A-Z",
      optionval: "a-z",
    },
    {
      optionname: "Alphabetical: Z-A",
      optionval: "z-a",
    },
    {
      optionname: "Newest Date",
      optionval: "newest-date",
    },
    {
      optionname: "Oldest Date",
      optionval: "oldest-date",
    },
  ];
  return (
    <Box as="div" className="">
      <Box as="div" className="flex flex-col justify-center items-center8">
        <Row className="items-center">
          <Columns className="col-12  col-md-3 col-xl-3">
            <Text as="div" className="flex flex-col gap-4">
              <Text as="div">
                <Select
                  selectAriaLabel="video-filter"
                  options={options}
                  onChange={(_value) => {
                    onSortChange(_value);
                  }}
                  defaultValue="newest-date"
                  className="relative  [&>button>span]:text-base [&>button]:rounded-[4px]"
                />
              </Text>
            </Text>
          </Columns>
        </Row>
      </Box>
    </Box>
  );
};

export default Filters;
