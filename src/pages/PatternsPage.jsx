import React, { useState, useCallback } from "react";
import Card from "../ui-library/Card";
import Button from "../ui-library/Button";
import Modal from "../ui-library/Modal";
import Layout from "../ui-library/Layout";
import Tabs from "../ui-library/Tabs";
import Toggle from "../ui-library/Toggle";
import DataLoader from "../ui-library/DataLoader";
import withLoading from "../ui-library/withLoading";
import Accordion from "../ui-library/Accordion";
import UserList from "../components/UserList";

const UserListWithLoading = withLoading(UserList);

function PatternsPage({ isDarkMode = false }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allowMultipleAccordion, setAllowMultipleAccordion] = useState(false);
  const [hocLoading, setHocLoading] = useState(false);

  const sampleUsers = [
    {
      id: 1,
      name: "Alice Johnson",
      username: "alice",
      email: "alice@example.com",
      phone: "123-456-7890",
      company: { name: "UI Labs" },
    },
    {
      id: 2,
      name: "Bob Smith",
      username: "bob",
      email: "bob@example.com",
      phone: "987-654-3210",
      company: { name: "Pattern Works" },
    },
  ];

  const loadSampleItems = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return ["Composition", "Compound Components", "Render Props", "HOC"];
  }, []);

  return (
    <div style={{ padding: "24px 0", display: "flex", flexDirection: "column", gap: "28px" }}>
<h2 style={{ margin: 0, color: isDarkMode ? "#ffffff" : "#111111" }}>
  UI Components Library — Advanced Patterns
</h2>
      {/* 1 & 2. Card + Button + Modal */}
      <Card title="Card & Button & Modal" size="large" isDarkMode={isDarkMode}>
        <p style={{ marginTop: 0 }}>
          Universal Card receiving children and props, paired with variant buttons and a dynamic Modal.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Open Confirm Modal
          </Button>
          <Button variant="secondary" onClick={() => setHocLoading((prev) => !prev)}>
            Toggle HOC Loading ({hocLoading ? "ON" : "OFF"})
          </Button>
          <Button variant="danger" onClick={() => setIsModalOpen(true)}>
            Delete Action
          </Button>
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} isDarkMode={isDarkMode}>
          <h3 style={{ marginTop: 0 }}>Delete product?</h3>
          <p>Are you sure you want to proceed with this action?</p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "18px" }}>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setIsModalOpen(false)}>
              Confirm
            </Button>
          </div>
        </Modal>
      </Card>

      {/* 3. Layout Composition */}
      <Card title="Layout Composition" size="large" isDarkMode={isDarkMode}>
        <Layout
          isDarkMode={isDarkMode}
          header={<strong>Component Composition Header</strong>}
          sidebar={
            <div>
              <p style={{ marginTop: 0, fontWeight: "600" }}>Sidebar</p>
              <p style={{ margin: 0, fontSize: "13px" }}>Navigation slot</p>
            </div>
          }
          footer={<span>Layout Footer Slot</span>}
        >
          <p style={{ marginTop: 0 }}>Main content passed as children into Layout.</p>
        </Layout>
      </Card>

      {/* 4. Compound Tabs */}
      <Card title="Compound Component: Tabs" size="large" isDarkMode={isDarkMode}>
        <Tabs isDarkMode={isDarkMode}>
          <Tabs.List>
            <Tabs.Tab>Profile</Tabs.Tab>
            <Tabs.Tab>Settings</Tabs.Tab>
            <Tabs.Tab>Orders</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel>Profile content</Tabs.Panel>
          <Tabs.Panel>Settings content</Tabs.Panel>
          <Tabs.Panel>Orders content</Tabs.Panel>
        </Tabs>
      </Card>

      {/* 5. Compound Toggle */}
      <Card title="Compound Component: Toggle" size="large" isDarkMode={isDarkMode}>
        <Toggle isDarkMode={isDarkMode}>
          <Toggle.Button>Toggle Additional Info</Toggle.Button>
          <Toggle.Content>Additional information revealed via Toggle Context.</Toggle.Content>
        </Toggle>
      </Card>

      {/* 6. Render Props: DataLoader */}
      <Card title="Render Props: DataLoader" size="large" isDarkMode={isDarkMode}>
        <DataLoader loadData={loadSampleItems}>
          {(data, loading, error) => {
            if (loading) return <p>Loading patterns list...</p>;
            if (error) return <p style={{ color: "#dc3545" }}>Error: {error}</p>;
            return (
              <ul style={{ margin: 0, paddingLeft: "20px" }}>
                {data?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }}
        </DataLoader>
      </Card>

      {/* 7. HOC: withLoading */}
      <Card title="Higher-Order Component: withLoading(UserList)" size="large" isDarkMode={isDarkMode}>
        <UserListWithLoading isLoading={hocLoading} users={sampleUsers} isDarkMode={isDarkMode} />
      </Card>

      {/* 8. Bonus: Accordion */}
      <Card title="Bonus: Accordion (Single / Multiple Mode)" size="large" isDarkMode={isDarkMode}>
        <div style={{ marginBottom: "12px" }}>
          <Button
            variant="secondary"
            onClick={() => setAllowMultipleAccordion((prev) => !prev)}
          >
            Mode: {allowMultipleAccordion ? "Multiple Open" : "Single Open"}
          </Button>
        </div>
        <Accordion allowMultiple={allowMultipleAccordion} isDarkMode={isDarkMode}>
          <Accordion.Item>
            <Accordion.Title>What is React?</Accordion.Title>
            <Accordion.Content>
              React is a JavaScript library for building user interfaces.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Title>What are components?</Accordion.Title>
            <Accordion.Content>
              Components are reusable UI elements that encapsulate structure and behavior.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </Card>
    </div>
  );
}

export default PatternsPage;