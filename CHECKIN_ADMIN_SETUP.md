# Checkin 管理功能（本地预览）

打开 `http://localhost:8000/checkin-admin.html`，或从 Checkin 页面点击“用户管理”。页面尝试只读载入 Firebase `checkins` 集合；添加、删除均只影响当前浏览器页面，刷新后恢复。不能用 `localhost` 页面管理真实数据。

演示登录账号为 `admin`，初始密码为 `123456`。在登录页点击“修改密码”会打开弹窗，填写账号、当前密码、新密码和确认密码即可修改；新密码保存在当前浏览器的 `localStorage` 中，刷新后继续有效。“忘记密码”会将演示密码重置为初始值。前端代码和浏览器存储不提供真实权限保护，不得用于正式网站。

现有数据模型中，`checkins/{姓名}` 同时充当成员条目和最新签到记录。添加用户会创建“未签到”条目；删除会删除该成员的最新记录。此功能**没有创建或删除 Firebase Authentication 账号**，也没有历史记录可管理。

真实管理功能目前在 `checkin-admin.html` 中由 `liveAdminEnabled = false` 关闭。启用前需要：

1. 在 Firebase Authentication 开启邮箱/密码登录，创建管理员账号并绑定邮箱。正式版的“忘记密码”将通过 Firebase 向该邮箱发送密码重置邮件；“修改密码”需要以当前密码重新验证身份，再更新 Firebase Auth 密码。
2. 在 Firestore 创建 `checkin_admins/{管理员 UID}` 文档，作为管理员授权标记；不要允许普通客户端创建或修改这个集合。
3. 审查并部署 Firestore Security Rules，使 `checkins` 的管理写入只允许管理员账号。现有 Checkin 页面允许匿名成员通过姓名直接写入，必须同时设计普通成员身份和写入规则，否则“管理员专属管理”无法得到真正保证。
4. 在 Firebase Rules Playground 或 Emulator 中验证：普通成员不能删除/添加他人记录，管理员可以管理，匿名用户不能管理。
5. 上述配置完成后，才将 `liveAdminEnabled` 改为 `true`，并测试线上登录、读取、添加和删除。

本地代码不会自动部署 Firebase 规则，也不会更改正式网站。
