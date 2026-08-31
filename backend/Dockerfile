# backend/Dockerfile
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app
COPY ../backend/pom.xml .
RUN mvn dependency:go-offline
COPY ../backend ./src
RUN mvn clean package -DskipTests 

# Runtime stage
FROM tomcat:9.0.120-jdk25-temurin
RUN rm -rf /usr/local/tomcat/webapps/*
COPY --from=build /app/target/ROOT.war /usr/local/tomcat/webapps/ROOT.war
EXPOSE 8080
CMD ["catalina.sh", "run"]