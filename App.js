import React, { useState } from "react";
import { Layout, Row, Col, Card, Input, Pagination } from "antd";
import "antd/dist/reset.css";
import "./App.css";

const { Header, Content, Footer } = Layout;

// 30 users (from Assignment 1 data)
const initialUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "123-456-7890", company: "Tech Corp", website: "johndoe.com", address: "123 Main St", image: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "987-654-3210", company: "Design Studio", website: "janesmith.com", address: "456 Park Ave", image: "https://randomuser.me/api/portraits/women/2.jpg" },
  { id: 3, name: "Sam Wilson", email: "sam@example.com", phone: "111-222-3333", company: "Finance Inc", website: "samwilson.com", address: "789 Wall St", image: "https://randomuser.me/api/portraits/men/3.jpg" },
  { id: 4, name: "Emma Watson", email: "emma@example.com", phone: "555-666-7777", company: "Movie World", website: "emmawatson.com", address: "101 Hollywood Blvd", image: "https://randomuser.me/api/portraits/women/4.jpg" },
  { id: 5, name: "Chris Evans", email: "chris@example.com", phone: "222-333-4444", company: "Marvel Studios", website: "chrisevans.com", address: "202 Captain St", image: "https://randomuser.me/api/portraits/men/5.jpg" },
  { id: 6, name: "Sophia Lee", email: "sophia@example.com", phone: "333-444-5555", company: "Art Hub", website: "sophialee.com", address: "303 Creative Ln", image: "https://randomuser.me/api/portraits/women/6.jpg" },
  { id: 7, name: "Michael Jordan", email: "mj@example.com", phone: "444-555-6666", company: "Sports Co", website: "michaeljordan.com", address: "404 Basketball Ct", image: "https://randomuser.me/api/portraits/men/7.jpg" },
  { id: 8, name: "Olivia Brown", email: "olivia@example.com", phone: "555-666-7777", company: "Fashion House", website: "oliviabrown.com", address: "505 Style St", image: "https://randomuser.me/api/portraits/women/8.jpg" },
  { id: 9, name: "Robert Downey", email: "rd@example.com", phone: "666-777-8888", company: "Stark Industries", website: "robertdowney.com", address: "606 Ironman Rd", image: "https://randomuser.me/api/portraits/men/9.jpg" },
  { id: 10, name: "Ava Green", email: "ava@example.com", phone: "777-888-9999", company: "Eco World", website: "avagreen.com", address: "707 Nature Ave", image: "https://randomuser.me/api/portraits/women/10.jpg" },
  { id: 11, name: "Liam Neeson", email: "liam@example.com", phone: "111-222-1111", company: "Action Co", website: "liam.com", address: "111 Hero St", image: "https://randomuser.me/api/portraits/men/11.jpg" },
  { id: 12, name: "Natalie Portman", email: "natalie@example.com", phone: "222-333-2222", company: "Cinema World", website: "natalie.com", address: "222 Film Ave", image: "https://randomuser.me/api/portraits/women/12.jpg" },
  { id: 13, name: "Tom Cruise", email: "tom@example.com", phone: "333-444-3333", company: "Hollywood", website: "tom.com", address: "333 Star Blvd", image: "https://randomuser.me/api/portraits/men/13.jpg" },
  { id: 14, name: "Scarlett Johansson", email: "scarlett@example.com", phone: "444-555-4444", company: "Marvel Studios", website: "scarlett.com", address: "444 Hero St", image: "https://randomuser.me/api/portraits/women/14.jpg" },
  { id: 15, name: "Will Smith", email: "will@example.com", phone: "555-666-5555", company: "Action Co", website: "will.com", address: "555 Movie Ave", image: "https://randomuser.me/api/portraits/men/15.jpg" },
  { id: 16, name: "Gal Gadot", email: "gal@example.com", phone: "666-777-6666", company: "Cinema World", website: "gal.com", address: "666 Wonder St", image: "https://randomuser.me/api/portraits/women/16.jpg" },
  { id: 17, name: "Chris Hemsworth", email: "chrisH@example.com", phone: "777-888-7777", company: "Marvel Studios", website: "chrisH.com", address: "777 Thor Rd", image: "https://randomuser.me/api/portraits/men/17.jpg" },
  { id: 18, name: "Emma Stone", email: "emmaS@example.com", phone: "888-999-8888", company: "Cinema World", website: "emmaS.com", address: "888 Film St", image: "https://randomuser.me/api/portraits/women/18.jpg" },
  { id: 19, name: "Brad Pitt", email: "brad@example.com", phone: "999-000-9999", company: "Hollywood", website: "brad.com", address: "999 Star Blvd", image: "https://randomuser.me/api/portraits/men/19.jpg" },
  { id: 20, name: "Angelina Jolie", email: "angelina@example.com", phone: "000-111-0000", company: "Cinema World", website: "angelina.com", address: "000 Film Ave", image: "https://randomuser.me/api/portraits/women/20.jpg" },
  { id: 21, name: "Leonardo DiCaprio", email: "leo@example.com", phone: "101-202-3030", company: "Hollywood", website: "leo.com", address: "101 Star Blvd", image: "https://randomuser.me/api/portraits/men/21.jpg" },
  { id: 22, name: "Jennifer Lawrence", email: "jennifer@example.com", phone: "202-303-4040", company: "Cinema World", website: "jennifer.com", address: "202 Film Ave", image: "https://randomuser.me/api/portraits/women/22.jpg" },
  { id: 23, name: "Johnny Depp", email: "johnny@example.com", phone: "303-404-5050", company: "Hollywood", website: "johnny.com", address: "303 Star Blvd", image: "https://randomuser.me/api/portraits/men/23.jpg" },
  { id: 24, name: "Meryl Streep", email: "meryl@example.com", phone: "404-505-6060", company: "Cinema World", website: "meryl.com", address: "404 Film St", image: "https://randomuser.me/api/portraits/women/24.jpg" },
  { id: 25, name: "Hugh Jackman", email: "hugh@example.com", phone: "505-606-7070", company: "Hollywood", website: "hugh.com", address: "505 Star Blvd", image: "https://randomuser.me/api/portraits/men/25.jpg" },
  { id: 26, name: "Emma Roberts", email: "emmaR@example.com", phone: "606-707-8080", company: "Cinema World", website: "emmaR.com", address: "606 Film Ave", image: "https://randomuser.me/api/portraits/women/26.jpg" },
  { id: 27, name: "Robert Pattinson", email: "robert@example.com", phone: "707-808-9090", company: "Hollywood", website: "robert.com", address: "707 Star Blvd", image: "https://randomuser.me/api/portraits/men/27.jpg" },
  { id: 28, name: "Natalie Dormer", email: "natalieD@example.com", phone: "808-909-1010", company: "Cinema World", website: "natalieD.com", address: "808 Film Ave", image: "https://randomuser.me/api/portraits/women/28.jpg" },
  { id: 29, name: "Daniel Craig", email: "daniel@example.com", phone: "909-101-1111", company: "Hollywood", website: "daniel.com", address: "909 Star Blvd", image: "https://randomuser.me/api/portraits/men/29.jpg" },
  { id: 30, name: "Gal Gadot2", email: "gal2@example.com", phone: "101-111-1212", company: "Cinema World", website: "gal2.com", address: "101 Film Ave", image: "https://randomuser.me/api/portraits/women/30.jpg" },
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  // Filter users based on search
  const filteredUsers = initialUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchText.toLowerCase()) ||
      u.email.toLowerCase().includes(searchText.toLowerCase()) ||
      u.phone.includes(searchText)
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  return (
    <Layout>
      <Header style={{ color: "white", textAlign: "center", fontSize: "24px" }}>
        Flipkart-style User Dashboard
      </Header>
      <Content style={{ padding: "20px" }}>
        <Input
          placeholder="Search by name, email, or phone"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setCurrentPage(1);
          }}
          style={{ marginBottom: "20px" }}
        />

        {currentUsers.length > 0 ? (
          <Row gutter={[16, 16]}>
            {currentUsers.map((user) => (
              <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                <Card
                  hoverable
                  cover={<img alt={user.name} src={user.image} />}
                  style={{ borderRadius: "10px" }}
                >
                  <Card.Meta
                    title={user.name}
                    description={
                      <>
                        <p><b>Email:</b> {user.email}</p>
                        <p><b>Phone:</b> {user.phone}</p>
                        <p><b>Company:</b> {user.company}</p>
                        <p><b>Website:</b> {user.website}</p>
                        <p><b>Address:</b> {user.address}</p>
                      </>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div style={{ textAlign: "center", marginTop: "50px", fontSize: "20px" }}>
            ❌ No results found
          </div>
        )}

        {filteredUsers.length > usersPerPage && (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Pagination
              current={currentPage}
              pageSize={usersPerPage}
              total={filteredUsers.length}
              onChange={(page) => setCurrentPage(page)}
              showSizeChanger={false}
            />
          </div>
        )}
      </Content>
      <Footer style={{ textAlign: "center" }}>
        © 2025 Flipkart-style User Dashboard
      </Footer>
    </Layout>
  );
}

export default App;
