## 配置文件访问权限

{% term "Home Assistant Operating System" %} 默认包含五个附加组件存储库：**Official apps**、**Home Assistant Community Apps**、**ESPHome**、**Music Assistant** 和 **Local apps**。您可以从附加组件商店安装这里提到的所有附加组件。要打开附加组件商店，请前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。

安装 Home Assistant OS 后，首先要做的事情之一就是让自己能够访问文件。有几种附加组件常用于此目的，大多数用户会混合使用多种附加组件。主机上的默认目录会映射到这些附加组件，以便各个附加组件所提供的服务能够访问它们。在主机系统上，这些目录位于 `/data` 分区上的 `/mnt/data/supervisor/`。

根据附加组件的不同，您可以访问以下部分或全部文件夹：

- `app_configs`
- `backup`
- `config`
- `local_apps`
- `media`
- `share`
- `ssl`

一些附加组件使用较早的名称 `addons` 和 `addon_configs` 来指代 `local_apps` 和 `app_configs`。**Samba share** 附加组件会以这两个名称共享这些文件夹。

---

### 安装和使用 Samba share 附加组件

**Samba share** 附加组件允许您将 Home Assistant 上的目录共享给网络中的其他系统。安装该附加组件后，您还可以在客户端计算机上使用自己偏好的编辑器来编辑文件。您可以从 **Official apps** 存储库安装它。

要安装该附加组件，请按照以下步骤操作：

1. 前往 {% my supervisor_addon title="**Settings** > **Apps** > **Samba share**" addon="core_samba" %} 并选择**安装**。
2. 在**配置**标签页上，设置**用户名**和**密码**，将它们妥善保管，然后保存更改。
   - 您可以指定任意用户名和密码。
   - 它们与您登录 Home Assistant 或登录用于访问文件的计算机时所使用的登录凭据无关。
   - 如果未设置用户名和密码，附加组件将无法启动。
3. 有关更多配置信息，请参阅**文档**标签页。
4. 要启动附加组件，请在**信息**标签页上选择**启动**。

要从其他设备访问 Home Assistant 目录，请按照以下步骤操作：

1. 前往 {% my network title="**Settings** > **System** > **Network**" %} 并记下**主机名**。
   - 或者，您也可以在路由器上查找 Home Assistant 的主机名或 IP 地址。
2. 从其他设备连接到 Home Assistant 的方式取决于您的系统。请使用以下选项之一：
   - **在 Windows 上**：打开**文件资源管理器**，在地址栏中输入带两个反斜杠的 IP 地址或主机名，如 `\\your.ha.ip.address` 或 `\\hostname`。

     <p class='img'>
         <img src='/home-assistant/images/hassio/screenshots/file_explorer.png' alt='Screenshot of File Explorer displaying the navigation to a file share using an IP address'>
         文件资源管理器截图，显示使用 IP 地址导航到文件共享的过程
     </p>

   - **在 macOS 上**：打开 **Finder**，选择**前往** > **连接服务器...**，然后以 `smb://your.ha.ip.address` 或 `smb://hostname` 的格式输入 IP 地址或主机名。
   - **在 Ubuntu 上**：打开 **Files**，在地址栏中以 `smb://your.ha.ip.address` 或 `smb://hostname` 的格式输入 IP 地址或主机名。

3. 输入您在 **Samba share** 附加组件配置中填写的凭据。
   - 您也可以选择让系统保存凭据，这样就无需再次输入。
4. 完成！现在您已经可以访问这些目录了，之后可以将它们挂载为驱动器或固定到快速访问。

---

### 安装和使用 Studio Code Server 附加组件

**Studio Code Server** 附加组件通过功能丰富的基于 Web 的 Visual Studio Code 编辑器版本提供访问。它目前仅支持 AMD64 和 aarch64/ARM64 机器。该附加组件还通过其内置终端提供对 Home Assistant 命令行界面（CLI）的访问，可用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等。（详情请参阅[通过命令行使用 Home Assistant](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)）。

<p class='img'>
<img src='/home-assistant/images/docs/configuration/config-yaml_via-vscode.png' alt='Screenshot of an example of a configuration.yaml file, accessed using the Studio Code Server app on a Home Assistant Operating System installation.'>
在 Home Assistant Operating System 安装上使用 Studio Code Server 附加组件访问 configuration.yaml 文件的示例。
</p>

要安装和使用 **Studio Code Server** 附加组件，请按照以下步骤操作：

1. 前往 {% my supervisor_addon title="**Settings** > **Apps** > **Studio Code Server**" addon="a0d7b954_vscode" %} 并选择**安装**。
2. 可选：在**信息**标签页上，开启**在侧边栏中显示**。
   - 有关此选项的作用，请参阅[附加组件选项](/home-assistant/common-tasks/os/apps/#app-options)。
3. 在**信息**标签页上，选择**启动**。
4. 有关配置设置的信息，请打开**文档**标签页。
5. 要开始浏览，请在**信息**标签页上选择**打开 Web UI**。

---

### 安装和使用 File editor 附加组件

**File editor** 附加组件是一个基于 Web 的文件系统浏览器和文本编辑器。它是 **Studio Code Server** 附加组件的更基础、更轻量的替代方案。编辑时会自动检查 YAML 文件的语法错误。

<p class='img'>
<img src='/home-assistant/images/docs/configuration/config-yaml_via-file-editor.png' alt='Screenshot of an example of a configuration.yaml file, accessed using the File editor app on a Home Assistant Operating System installation.'>
在 Home Assistant Operating System 安装上使用 File editor 附加组件访问 configuration.yaml 文件的示例。
</p>

要安装和使用 **File editor** 附加组件，请按照以下步骤操作：

1. 前往 {% my supervisor_addon title="**Settings** > **Apps** > **File editor**" addon="core_configurator" %} 并选择**安装**。
   - 默认情况下，该附加组件允许您访问 `/config` 目录中的文件。
2. 如果您想访问 `/config` 目录以外的目录，请关闭**强制基本路径**选项：
   - 打开**配置**标签页。
   - 关闭**强制基本路径**，然后选择**保存**。
   - **强制基本路径**选项可防止您意外修改 `/config` 目录以外的文件。
3. 有关其他配置设置的信息，请打开**文档**标签页。
4. 要启动附加组件，请在**信息**标签页上选择**启动**。
5. 要开始浏览，请在**信息**标签页上选择**打开 Web UI**。

---

### 安装和使用 SSH 附加组件

如果您想使用 Home Assistant 命令行或 SSH 客户端，可以通过 **Terminal & SSH** 附加组件来实现。

**Terminal & SSH** 附加组件提供以下功能：

- 它提供一个 Web 终端，您可以从 Home Assistant 用户界面访问该终端。
- 它允许您使用 Home Assistant 命令行界面（CLI），该界面提供了用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等操作的自定义命令。
  - 有关命令行命令的列表，请参阅[通过命令行使用 Home Assistant](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。
- 它允许使用 SSH 客户端连接到您的系统。
- 它还包含 nano 和 vi 编辑器等常用工具。
- Terminal & SSH 附加组件**不提供**对底层主机文件系统的访问。

要开始使用 **Terminal & SSH** 附加组件，请按照以下步骤操作：

1. 前往 {% my supervisor_addon title="**Settings** > **Apps** > **Terminal & SSH**" addon="core_ssh" %} 并选择**安装**。
2. 要使用 Web 终端，请在**信息**标签页上选择**启动**，然后选择**打开 Web UI**。
   - 现在，您可以开始输入您的[命令](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。
3. 如果您想使用 SSH 客户端进行连接，则需要输入凭据和端口：
   1. 打开**配置**标签页。
   2. 在**授权密钥**下添加您的公钥，或输入**密码**。然后选择**保存**。
   3. 在**网络**下，选择**显示禁用的端口**。在 **SSH 端口**中输入一个端口，例如 `22`。然后选择**保存**。
   4. 在**信息**标签页上，选择**重启**。
