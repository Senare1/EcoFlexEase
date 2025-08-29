import React from 'react'
import Wrapper from './Wrapper'
import SectionHeader from './SectionHeader'
import AccordionAndSearchBar from './AccordionAndSearchBar'
import DataByBranchInsuredPolicy from './DataByBranchInsuredPolicy'
import FilterOnPaginatedData from './FilterOnPaginatedData'
import BodyData from './BodyData'

const CommonPage = () => {
  return (
   <Wrapper>
        <SectionHeader />
        <AccordionAndSearchBar>
            <DataByBranchInsuredPolicy />
            <FilterOnPaginatedData />
        </AccordionAndSearchBar>
        <BodyData />
   </Wrapper>
  )
}

export default CommonPage;