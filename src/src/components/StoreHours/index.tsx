import { Columns } from '@dxp-feed/ui/Columns';
import { Row } from '@dxp-feed/ui/Row';
import { Tabs, Tab, TabPanel } from '@dxp-feed/ui/Tabs';

const StoreHours = () => {
    return (
        <>
            <Tabs defaultActiveTab={0}>
                <Row>
                    <Columns className="col-4">
                        <div className="tab-list" role="tablist" aria-label="Sample Tabs">
                            <Tab index={0} label="Tab 1" />
                            <Tab index={1} label="Tab 2" />
                            <Tab index={2} label="Tab 3" />
                        </div>
                    </Columns>
                    <Columns className="col-4">
                    <TabPanel index={0}>
                    <p>Content for Tab 1</p>
                </TabPanel>
                <TabPanel index={1}>
                    <p>Content for Tab 2</p>
                </TabPanel>
                <TabPanel index={2}>
                    <p>Content for Tab 3</p>
                </TabPanel>
                    </Columns>
                </Row>
            </Tabs>
        </>
    )
}

export default StoreHours
