# Windows

## 下载

- 官方下载：https://www.microsoft.com/zh-cn/software-download/windows11
- 原版镜像：https://next.itellyou.cn/

## 跳过联网安装

`Shift + F10` 打开命令提示符窗口，部分笔记本需要用 `Fn + Shift + F10`

```bat
oobe\BypassNRO.cmd
```

回车后重启，网络选择页点 `我没有 Internet 连接`

## 使用本地账户

OOBE 登录微软账户那一步同样先 `Shift + F10` 开命令行，执行：

```bat
start ms-cxh:localonly
```

会弹出本地账户创建窗口，填用户名密码即可

## 激活

### MAS

MAS（Microsoft Activation Scripts）官网：https://massgrave.dev

PowerShell 里执行：

```powershell
irm https://get.activated.win | iex
```

根据菜单选择激活 Windows 或 Office

### Office Tool Plus

用 Office Tool Plus 下载和部署 Office：https://otp.landian.vip/zh-cn/

也可以直接用 MAS 激活已安装的 Office

## 系统优化

### Winhance

全部设置直接用软件里的推荐项：https://github.com/memstechtips/Winhance

### 性能选项

打开 `sysdm.cpl` → 高级 → 性能 → 设置，选「调整为最佳性能」，然后勾回这三项：

- **平滑屏幕字体边缘**
- **显示缩略图，而不是显示图标**
- **拖动时显示窗口内容**

再在 `设置 → 辅助功能 → 视觉效果` 里关掉：

- 动画效果
- 透明效果

### 经典右键菜单

恢复 Win10 那套右键菜单：

```powershell
reg.exe add "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\InprocServer32" /f /ve
```

```powershell
taskkill /f /im explorer.exe ; start explorer.exe
```

### 显示资源占用

Sidebar Diagnostics，在桌面侧边栏显示 CPU、内存、网速等：https://github.com/ArcadeRenegade/SidebarDiagnostics

## AD 域搭建

### 安装域服务

进入 Windows Server，配置好 IP 和网关

服务器管理器 → 添加角色和功能，勾选「Active Directory 域服务」并安装

![添加角色和功能，勾选 Active Directory 域服务](/images/ad/add-role.png)

装完点服务器管理器顶部的旗帜通知 → 将此服务器提升为域控制器

![部署后配置，将此服务器提升为域控制器](/images/ad/promote-dc.png)

设置默认密码

```text
Passworld123
```

提示 Administrator 没有密码时，先给本地管理员设一个

```bash
net user Administrator Passworld123
```

一路安装完，重启后退出默认账户，用管理员账户登录

```text
Administrator
Passworld123
```

### 修改管理员密码

工具 → Active Directory 用户和计算机，找到刚刚的域 → Users → Administrator，修改密码

![Users 里的 Administrator，右键重置密码](/images/ad/reset-password.png)

之后就可以用域控的管理员账户登录

```text
JD\Administrator
```

### 创建用户

在 Active Directory 用户和计算机的 Users 里创建新员工用户

### 新电脑开通

先把新电脑的 DNS 指向域控服务器的 IP，然后登录域控里创建的用户

### 普通用户提权

在客户机上用域控管理员账户登录

```text
JD\Administrator
```

Win + X → 计算机管理 → 本地用户和组 → 组 → Administrators → 添加，输入要提权的用户比如 wang，点「检查名称」，出现类似 `JD\wang` 后添加即可，然后重启

同时也可以删除系统默认创建的用户
