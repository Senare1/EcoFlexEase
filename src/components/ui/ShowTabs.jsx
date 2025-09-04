import React from 'react'
import { Tab,Tabs, TabList, TabPanel } from 'react-tabs'
import 'react-tabs/style/react-tabs.css';
import ListAllLabel from './ListAllLabel'
import { useNavigate } from 'react-router-dom';

const ShowTabs = ({tabNames,elements = []}) => {
  const navigate = useNavigate();
  console.log(tabNames)
  return (
    <div className='m-3'>
      
      <Tabs>
        <TabList>
          {tabNames?.map((tabName) => (<Tab>{tabName}</Tab>))}
        </TabList>
          {elements.length > 0 && 
            elements.map(
              (element)=>((element.lenght > 0) ? 
              element.map(
                (el) => <TabPanel><ListAllLabel element={el.element} keyLabelOptions={el.keyLabelOptions} /></TabPanel>):
                (<TabPanel><ListAllLabel element={element.element} keyLabelOptions={element.keyLabelOptions} /></TabPanel>)
              ))}
      </Tabs>
    </div>
  )
}

export default ShowTabs
