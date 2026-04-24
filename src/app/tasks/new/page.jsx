"use client"
import { addNewTask } from '@/lib/actions';
import SelectTask from '@/ui/SelectTask';
import { Button, Input, Label, ListBox, TextField,Select, Form, FieldError } from '@heroui/react';
import React from 'react';
// import { useFormState } from 'react-dom';

const NewTaskPage = () => {
// const {pending} = useFormState();
// console.log(useFormState, pending, 'this is pending')

    return (
        <div className='px-12 w-3/5 mx-auto'>
            <h1 className='text-4xl font-bold mb-3'>New Task</h1>
            <Form action={addNewTask} className="flex flex-col gap-4">
            
                <TextField
                validate={(value) =>{
                    if(value.length <6){
                        return "title must be at least 8 characters";
                    }
                }}
                 className="w-full" name="title" type="text">
                    <Label>Title</Label>
                    <Input placeholder="Enter your title" />
                    <FieldError/>
                </TextField>

                <TextField className="w-full" name="description" type="text">
                    <Label>Description</Label>
                    <Input placeholder="Enter your Description" />
                </TextField>


                <SelectTask />

                <Select name="status" className="w-[256px]" placeholder="Select one">
                    <Label>Status</Label>
                    <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            <ListBox.Item id="pending" textValue="Pending">
                                Pending
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="in-progress" textValue="Progress">
                                Progress
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="completed" textValue="Completed">
                                Completed
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                        </ListBox>
                    </Select.Popover>
                </Select>
                <TextField className="w-full" name="dueDate" type="text">
                    <Label>DueDate</Label>
                    <Input placeholder="Enter your dueDate" />
                </TextField>
               
                    <Button slot="close" variant="secondary">
                        Cancel
                    </Button>
                    <Button slot='close' type="submit">Submit Task</Button>
              
            </Form>
        </div>
    );
};

export default NewTaskPage;