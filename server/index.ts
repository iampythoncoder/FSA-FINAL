import express from "express";
import cors from "cors";
import { db } from "./db";
import { projects, users, userRoles } from "../shared/schema";
import { eq, desc } from "drizzle-orm";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

app.get("/api/projects", async (req, res) => {
  try {
    const status = req.query.status as string || "active";
    const allProjects = await db
      .select()
      .from(projects)
      .where(eq(projects.status, status as any))
      .orderBy(desc(projects.createdAt));
    res.json(allProjects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

app.get("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));
    
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

app.post("/api/projects", async (req, res) => {
  try {
    const projectData = req.body;
    const [newProject] = await db
      .insert(projects)
      .values({
        title: projectData.title,
        description: projectData.description,
        category: projectData.category,
        goalAmount: projectData.goal_amount.toString(),
        currentAmount: "0",
        imageUrl: projectData.image_url || null,
        gofundmeLink: projectData.gofundme_link || null,
        contactName: projectData.contact_name || null,
        contactEmail: projectData.contact_email || null,
        contactPhone: projectData.contact_phone || null,
        creatorId: projectData.creator_id || null,
        status: "pending",
      })
      .returning();
    res.json(newProject);
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ error: "Failed to create project" });
  }
});

app.patch("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const [updatedProject] = await db
      .update(projects)
      .set({
        status: updateData.status,
        rejectionReason: updateData.rejection_reason,
        reviewedAt: updateData.status === "active" || updateData.status === "rejected" ? new Date() : undefined,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();
    
    if (!updatedProject) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(updatedProject);
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).json({ error: "Failed to update project" });
  }
});

app.post("/api/auth/signup", async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    
    if (existingUser.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }
    
    const hashedPassword = hashPassword(password);
    
    const [newUser] = await db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        fullName,
      })
      .returning();
    
    const { password: _, ...userWithoutPassword } = newUser;
    res.json({ user: userWithoutPassword });
  } catch (error) {
    console.error("Error signing up:", error);
    res.status(500).json({ error: "Failed to create account" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = hashPassword(password);
    
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    
    if (!user || user.password !== hashedPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    
    const roles = await db
      .select()
      .from(userRoles)
      .where(eq(userRoles.userId, user.id));
    
    const isAdmin = roles.some(r => r.role === "admin");
    
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword, isAdmin });
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({ error: "Failed to log in" });
  }
});

app.get("/api/auth/check-admin/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const roles = await db
      .select()
      .from(userRoles)
      .where(eq(userRoles.userId, userId));
    
    const isAdmin = roles.some(r => r.role === "admin");
    res.json({ isAdmin });
  } catch (error) {
    console.error("Error checking admin:", error);
    res.status(500).json({ error: "Failed to check admin status" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
