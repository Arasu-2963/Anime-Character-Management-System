// __tests__/characterCrud.test.js
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AddCharacter from "../components/AddCharacter";
import EditCharacter from "../components/EditCharacter";
import CharacterList from "../components/CharacterList";
import Navbar from "../components/Navbar";

// Mock axios
jest.mock("axios");

describe("Navbar Component", () => {
  test("renders navbar title", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText("AnimeDB")).toBeInTheDocument();
  });

  test("renders characters link", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText("Characters")).toBeInTheDocument();
  });

  test("renders add character link", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText("Add Character")).toBeInTheDocument();
  });
});

describe("CharacterList Component (READ + DELETE)", () => {
  const mockCharacters = [
    { id: 1, characterName: "Naruto", animeSeries: "Naruto", role: "Hero", age: 17, powerLevel: 9000 },
    { id: 2, characterName: "Sasuke", animeSeries: "Naruto", role: "Rival", age: 17, powerLevel: 8500 },
  ];

  test("fetches and displays characters", async () => {
    axios.get.mockResolvedValue({ data: mockCharacters });
    render(
      <MemoryRouter>
        <CharacterList />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getAllByText("Naruto").length).toBeGreaterThan(0));
    expect(screen.getByText("Sasuke")).toBeInTheDocument();
  });

  test("handles delete character", async () => {
    axios.get.mockResolvedValue({ data: mockCharacters });
    axios.delete.mockResolvedValue({ data: {} });

    render(
      <MemoryRouter>
        <CharacterList />
      </MemoryRouter>
    );

    await waitFor(() => screen.getAllByText("Naruto"));
    fireEvent.click(screen.getAllByText("Delete")[0]);

    await waitFor(() => {
      expect(axios.delete).toHaveBeenCalledWith(
        expect.stringContaining("/1")
      );
    });
  });

  test("handles API error on fetch", async () => {
    axios.get.mockRejectedValue(new Error("Server Error"));
    render(
      <MemoryRouter>
        <CharacterList />
      </MemoryRouter>
    );
    await waitFor(() => expect(axios.get).toHaveBeenCalled());
  });

  test("renders empty table when no characters", async () => {
    axios.get.mockResolvedValue({ data: [] });
    render(
      <MemoryRouter>
        <CharacterList />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.queryByText("Naruto")).toBeNull());
  });
});

describe("AddCharacter Component (CREATE)", () => {
  test("submits form and posts new character", async () => {
    axios.post.mockResolvedValue({ data: { id: 1 } });

    render(
      <MemoryRouter>
        <AddCharacter />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Name"), { target: { value: "Goku", name: "characterName" } });
    fireEvent.change(screen.getByPlaceholderText("Anime Series"), { target: { value: "DBZ", name: "animeSeries" } });
    fireEvent.change(screen.getByPlaceholderText("Role"), { target: { value: "Hero", name: "role" } });
    fireEvent.change(screen.getByPlaceholderText("Age"), { target: { value: "30", name: "age" } });
    fireEvent.change(screen.getByPlaceholderText("Power Level"), { target: { value: "15000", name: "powerLevel" } });

    fireEvent.click(screen.getByText("Add"));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining("/characters"),
        expect.objectContaining({ characterName: "Goku" })
      );
    });
  });

  test("handles API error on add", async () => {
    axios.post.mockRejectedValue(new Error("Network Error"));

    render(
      <MemoryRouter>
        <AddCharacter />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Name"), { target: { value: "Goku", name: "characterName" } });
    fireEvent.change(screen.getByPlaceholderText("Anime Series"), { target: { value: "DBZ", name: "animeSeries" } });
    fireEvent.change(screen.getByPlaceholderText("Role"), { target: { value: "Hero", name: "role" } });
    fireEvent.change(screen.getByPlaceholderText("Age"), { target: { value: "30", name: "age" } });
    fireEvent.change(screen.getByPlaceholderText("Power Level"), { target: { value: "15000", name: "powerLevel" } });

    fireEvent.click(screen.getByText("Add"));

    await waitFor(() => expect(axios.post).toHaveBeenCalled());
  });
});

describe("EditCharacter Component (UPDATE)", () => {
  const mockCharacter = { id: 1, characterName: "Goku", animeSeries: "DBZ", role: "Hero", age: 30, powerLevel: 15000 };

  test("loads character data and updates it", async () => {
    axios.get.mockResolvedValue({ data: mockCharacter });
    axios.put.mockResolvedValue({ data: { ...mockCharacter, role: "Saiyan God" } });

    render(
      <MemoryRouter initialEntries={["/edit/1"]}>
        <Routes>
          <Route path="/edit/:id" element={<EditCharacter />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => screen.getByDisplayValue("Goku"));
    fireEvent.change(screen.getByDisplayValue("Hero"), { target: { value: "Saiyan God", name: "role" } });
    fireEvent.click(screen.getByText("Update"));

    await waitFor(() => {
      expect(axios.put).toHaveBeenCalledWith(
        expect.stringContaining("/1"),
        expect.objectContaining({ role: "Saiyan God" })
      );
    });
  });

  test("handles API error on fetch", async () => {
    axios.get.mockRejectedValue(new Error("Fetch error"));

    render(
      <MemoryRouter initialEntries={["/edit/1"]}>
        <Routes>
          <Route path="/edit/:id" element={<EditCharacter />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => expect(axios.get).toHaveBeenCalled());
  });

  test("handles API error on update", async () => {
    axios.get.mockResolvedValue({ data: mockCharacter });
    axios.put.mockRejectedValue(new Error("Update failed"));

    render(
      <MemoryRouter initialEntries={["/edit/1"]}>
        <Routes>
          <Route path="/edit/:id" element={<EditCharacter />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => screen.getByDisplayValue("Goku"));
    fireEvent.change(screen.getByDisplayValue("Hero"), { target: { value: "Saiyan God", name: "role" } });
    fireEvent.click(screen.getByText("Update"));

    await waitFor(() => expect(axios.put).toHaveBeenCalled());
  });
});
