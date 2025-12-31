import type { Tab } from "../../types/tabbing.types";

type CategoryTabsProps = {
    tabs: Tab[];
    activeTab: Tab;
    onChange: (tab: Tab) => void;
}


const CategoryTabs = ({ tabs, activeTab, onChange }: CategoryTabsProps) => {
    return (
        <div className='tabs'>
            {tabs.map((tab) => (
                <button className={`tab ${activeTab === tab ? 'active' : ''}`} key={tab} onClick={() => onChange(tab)}>{tab}</button>
            ))}
        </div>)
}

export default CategoryTabs