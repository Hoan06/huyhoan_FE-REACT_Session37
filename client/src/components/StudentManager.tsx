import { Row, Col, Card, Spin, Button, Modal, Input } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import NavBar from "./NavBar";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispath, RootState } from "../store/store";
import {
  deleteStudent,
  fetchData,
  updateStudent,
  type Student,
} from "../features/studentSlice";
import { useEffect, useState } from "react";

const StudentManager = () => {
  const { students, status, error } = useSelector(
    (state: RootState) => state.student
  );
  const dispatch = useDispatch<AppDispath>();

  // state filter
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("az");

  // state edit
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sinh viên không ?")) {
      dispatch(deleteStudent(id));
    }
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleUpdate = () => {
    if (editingStudent) {
      dispatch(updateStudent(editingStudent));
      setIsModalOpen(false);
      setEditingStudent(null);
    }
  };

  const filteredStudents = students
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => (filter === "all" ? true : s.grade === filter))
    .sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h2
        style={{
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        🎓 Student Manager
      </h2>

      <NavBar
        onSearch={(text) => setSearch(text)}
        onFilter={(g) => setFilter(g)}
        onSort={(s) => setSort(s)}
      />

      {status === "pending" ? (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <Spin size="large" />
        </div>
      ) : status === "rejected" ? (
        <p style={{ color: "red" }}>Lỗi tải dữ liệu: {String(error)}</p>
      ) : (
        <Row gutter={[16, 16]}>
          {filteredStudents.map((s) => (
            <Col xs={24} sm={12} md={8} key={s.id}>
              <Card style={{ borderRadius: 6 }} title={s.name}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <p>
                    Age: {s.age} - Grade: {s.grade}
                  </p>
                  <div>
                    <Button
                      type="text"
                      icon={<EditOutlined />}
                      onClick={() => handleEdit(s)}
                    />
                    <Button
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDelete(s.id)}
                    />
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal
        title="Sửa thông tin sinh viên"
        open={isModalOpen}
        onOk={handleUpdate}
        onCancel={() => setIsModalOpen(false)}
        okText="Lưu"
        cancelText="Hủy"
      >
        {editingStudent && (
          <>
            <Input
              value={editingStudent.name}
              onChange={(e) =>
                setEditingStudent({ ...editingStudent, name: e.target.value })
              }
              style={{ marginBottom: 10 }}
            />
            <Input
              type="number"
              value={editingStudent.age}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  age: Number(e.target.value),
                })
              }
              style={{ marginBottom: 10 }}
            />
            <Input
              value={editingStudent.grade}
              onChange={(e) =>
                setEditingStudent({ ...editingStudent, grade: e.target.value })
              }
            />
          </>
        )}
      </Modal>
    </div>
  );
};

export default StudentManager;
