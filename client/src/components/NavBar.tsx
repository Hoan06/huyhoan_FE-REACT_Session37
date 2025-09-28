import { useState } from "react";
import { Button, Input, Select, Modal, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { addStudent, type Student } from "../features/studentSlice";
import { useDispatch } from "react-redux";
import type { AppDispath } from "../store/store";

const { Option } = Select;

interface NavBarProps {
  onSearch: (text: string) => void;
  onFilter: (grade: string) => void;
  onSort: (sort: string) => void;
}

const NavBar: React.FC<NavBarProps> = ({ onSearch, onFilter, onSort }) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [inputName, setInputName] = useState("");
  const [inputAge, setInputAge] = useState("");
  const [inputGrade, setInputGrade] = useState("");
  const [errorName, setErrorName] = useState("");
  const [errorAge, setErrorAge] = useState("");
  const [errorGrade, setErrorGrade] = useState("");
  const dispatch = useDispatch<AppDispath>();

  const handleAdd = () => {
    let flag = 0;
    if (inputName === "") {
      setErrorName("Vui lòng nhập tên sinh viên!");
      flag = 1;
    }
    if (inputAge === "") {
      setErrorAge("Vui lòng nhập tuổi sinh viên!");
      flag = 1;
    }
    if (inputGrade === "") {
      setErrorGrade("Vui lòng nhập lớp cho sinh viên!");
      flag = 1;
    }
    if (flag === 0) {
      const newData: Student = {
        id: Date.now(),
        name: inputName,
        age: Number(inputAge),
        grade: inputGrade,
      };
      dispatch(addStudent(newData));
      setInputName("");
      setInputAge("");
      setInputGrade("");
      setOpen(false);
    }
  };

  return (
    <>
      <div style={{ marginBottom: 10 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setOpen(true)}
        >
          ADD STUDENT
        </Button>
      </div>

      <div
        style={{
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <Input.Search
          placeholder="Tìm theo tên"
          style={{ width: 200 }}
          onSearch={(value) => onSearch(value)}
        />
        <Select
          defaultValue="all"
          style={{ width: 120 }}
          onChange={(value) => onFilter(value)}
        >
          <Option value="all">Tất cả</Option>
          <Option value="10A1">10A1</Option>
          <Option value="10A2">10A2</Option>
          <Option value="11B1">11B1</Option>
        </Select>
        <Select
          defaultValue="az"
          style={{ width: 150 }}
          onChange={(value) => onSort(value)}
        >
          <Option value="az">Name A → Z</Option>
          <Option value="za">Name Z → A</Option>
        </Select>
        <Button
          onClick={() => {
            onSearch("");
            onFilter("all");
            onSort("az");
          }}
        >
          Clear
        </Button>
      </div>

      <Modal
        title="Add Student"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleAdd}
        okText="ADD"
        cancelText="CANCEL"
      >
        <Form form={form} layout="vertical">
          <Form.Item label="Name" name="name">
            <Input
              onChange={(e) => {
                setInputName(e.target.value);
                setErrorName("");
              }}
            />
            <p style={{ color: "red" }}>{errorName}</p>
          </Form.Item>
          <Form.Item label="Age" name="age" initialValue={16}>
            <Input
              type="number"
              onChange={(e) => {
                setInputAge(e.target.value);
                setErrorAge("");
              }}
            />
            <p style={{ color: "red" }}>{errorAge}</p>
          </Form.Item>
          <Form.Item label="Grade" name="grade">
            <Input
              onChange={(e) => {
                setInputGrade(e.target.value);
                setErrorGrade("");
              }}
            />
            <p style={{ color: "red" }}>{errorGrade}</p>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default NavBar;
