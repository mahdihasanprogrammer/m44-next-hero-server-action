import { Label, ListBox,Select } from "@heroui/react";


const SelectTask = () => {
    return (
        <Select name="priority" className="w-[256px]" placeholder="Select one">
            <Label>Priority</Label>
            <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
                <ListBox>
                    <ListBox.Item id="low" textValue="Low">
                       Low
                        <ListBox.ItemIndicator />
                    </ListBox.Item>
                    <ListBox.Item id="medium" textValue="Medium">
                        Medium
                        <ListBox.ItemIndicator />
                    </ListBox.Item>
                    <ListBox.Item id="high" textValue="High">
                        High
                        <ListBox.ItemIndicator />
                    </ListBox.Item>
                </ListBox>
            </Select.Popover>
        </Select>
    );
};

export default SelectTask;