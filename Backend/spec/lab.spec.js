const request = require("supertest");
const app = require("..");

const req = request(app);

describe("lab testing:", () => {
  let user1, token1, user2, token2, todo1;

  beforeAll(async () => {
    let myUser1 = { name: "lab1", email: "lab1@gmail.com", password: "123" };
    let myUser2 = { name: "lab2", email: "lab2@gmail.com", password: "123" };

    let res1 = await req.post("/user/signup").send(myUser1);
    user1 = res1.body.data;
    let login1 = await req.post("/user/login").send(myUser1);
    token1 = login1.body.token;

    let res2 = await req.post("/user/signup").send(myUser2);
    user2 = res2.body.data;
    let login2 = await req.post("/user/login").send(myUser2);
    token2 = login2.body.token;

    let todoRes = await req
      .post("/todo")
      .send({ title: "lab1 todo" })
      .set({ authorization: token1 });
    todo1 = todoRes.body.data;
  });

  describe("users routes:", () => {
    it("req to get(/search) ,expect to get the correct user with his name", async () => {
      let res = await req.get(`/user/search?name=${user1.name}`);
      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe(user1.name);
    });

    it("req to get(/search) with invalid name ,expect res status and res message to be as expected", async () => {
      let res = await req.get(`/user/search?name=invalid_name_123`);
      expect(res.status).toBe(200);
      expect(res.body.message).toBe(
        "There is no user with name: invalid_name_123",
      );
    });

    it("req to delete(/) ,expect res status to be 200 and a message sent in res", async () => {
      let res = await req.delete("/user/");
      expect(res.status).toBe(200);
      expect(res.body.message).toBe("users have been deleted successfully");
    });
  });

  describe("todos routes:", () => {
    it("req to patch(/) with id only ,expect res status and res message to be as expected", async () => {
      let res = await req
        .patch(`/todo/${todo1._id}`)
        .set({ authorization: token1 });
      expect(res.status).toBe(400);
      expect(res.body.message).toBe("must provide title and id to edit todo");
    });

    it("req to patch(/) with id and title ,expect res status and res to be as expected", async () => {
      let res = await req
        .patch(`/todo/${todo1._id}`)
        .send({ title: "new title" })
        .set({ authorization: token1 });
      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe("new title");
    });

    it("req to get( /user) ,expect to get all user's todos", async () => {
      let res = await req.get("/todo/user").set({ authorization: token1 });
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
      expect(res.body.data[0].title).toBe("new title");
    });

    it("req to get( /user) ,expect to not get any todos for user hasn't any todo", async () => {
      let res = await req.get("/todo/user").set({ authorization: token2 });
      expect(res.status).toBe(200);
      expect(res.body.message).toBe(`Couldn't find any todos for ${user2._id}`);
    });
  });
});
