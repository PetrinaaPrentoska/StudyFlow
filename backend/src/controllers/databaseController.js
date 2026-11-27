const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Subject = require("../models/Subject");
const Task = require("../models/Task");
const Material = require("../models/Material");
const Comment = require("../models/Comment");

const resetDatabase = async (req, res) => {
  try {
    // Бришење на сите постојни податоци
    await Comment.deleteMany({});
    await Material.deleteMany({});
    await Task.deleteMany({});
    await Subject.deleteMany({});
    await User.deleteMany({});

    // Креирање тест-корисници
    const hashedPassword = await bcrypt.hash("StudyFlow123!", 10);

    const admin = await User.create({
      firstName: "Admin",
      lastName: "StudyFlow",
      email: "admin@studyflow.com",
      password: hashedPassword,
      role: "admin",
    });

    const student = await User.create({
      firstName: "Marko",
      lastName: "Krstev",
      email: "marko@studyflow.com",
      password: hashedPassword,
      role: "user",
    });

    // Креирање предмети
    const subjects = await Subject.insertMany([
      {
        name: "Веб програмирање",
        code: "CS301",
        professor: "Проф. Иван Петров",
        semester: 5,
        ects: 6,
        year: 3,
        category: "Програмирање",
        description: "Изучување на современи веб технологии.",
        owner: student._id,
      },
      {
        name: "Бази на податоци",
        code: "CS302",
        professor: "Проф. Марија Николовска",
        semester: 5,
        ects: 6,
        year: 3,
        category: "Компјутерски науки",
        description: "Работа со релациони и NoSQL бази.",
        owner: student._id,
      },
    ]);

    // Креирање задачи
    const tasks = await Task.insertMany([
      {
        title: "Изработка на React проект",
        description: "Креирање веб апликација со React.",
        subject: subjects[0]._id,
        owner: student._id,
        type: "project",
        deadline: new Date(Date.now() + 7 * 86400000),
        priority: "high",
        status: "in-progress",
      },
      {
        title: "Подготовка за испит",
        description: "Повторување на SQL и MongoDB.",
        subject: subjects[1]._id,
        owner: student._id,
        type: "exam",
        deadline: new Date(Date.now() + 14 * 86400000),
        priority: "medium",
        status: "pending",
      },
      {
        title: "HTML и CSS вежба",
        description: "Завршување на практичната задача.",
        subject: subjects[0]._id,
        owner: student._id,
        type: "homework",
        deadline: new Date(Date.now() - 86400000),
        priority: "low",
        status: "completed",
      },
    ]);

    // Креирање материјали
    await Material.insertMany([
      {
        title: "React документација",
        description: "Официјална документација за React.",
        type: "link",
        url: "https://react.dev/",
        subject: subjects[0]._id,
        owner: student._id,
      },
      {
        title: "MongoDB документација",
        description: "Материјали за работа со MongoDB.",
        type: "link",
        url: "https://www.mongodb.com/docs/",
        subject: subjects[1]._id,
        owner: student._id,
      },
    ]);

    // Креирање коментар
    await Comment.create({
      text: "Потребно е да се заврши проектот пред рокот.",
      task: tasks[0]._id,
      author: student._id,
    });

    res.status(200).json({
      message: "Базата е успешно ресетирана и пополнета со тест-податоци.",
      testAccounts: {
        admin: "admin@studyflow.com",
        student: "marko@studyflow.com",
        password: "StudyFlow123!",
      },
      inserted: {
        users: 2,
        subjects: subjects.length,
        tasks: tasks.length,
        materials: 2,
        comments: 1,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при ресетирање на базата.",
      error: error.message,
    });
  }
};

module.exports = { resetDatabase };
