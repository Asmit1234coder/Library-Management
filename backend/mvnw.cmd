
@ECHO OFF
setlocal
set MAVEN_OPTS=%MAVEN_OPTS%
set BASE_DIR=%~dp0
java %MAVEN_OPTS% -cp "%BASE_DIR%\.mvn\wrapper\maven-wrapper.jar" -Dmaven.multiModuleProjectDirectory=%BASE_DIR% org.apache.maven.wrapper.MavenWrapperMain %*
