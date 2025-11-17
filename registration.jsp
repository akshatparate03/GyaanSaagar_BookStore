<%@ page import="java.sql.*" %>
    <html>

    <body>

        <!-- ------ Registration Form ------ -->
        <form method="post">
            <input type="text" name="name" placeholder="Name" required><br>
            <input type="email" name="email" placeholder="Email" required><br>
            <input type="password" name="pass" placeholder="Password" required><br>
            <button type="submit">Register</button>
        </form>

        <% if (request.getMethod().equals("POST")) { String name=request.getParameter("name"); String
            email=request.getParameter("email"); String pass=request.getParameter("pass"); try {
            Class.forName("com.mysql.cj.jdbc.Driver"); Connection
            con=DriverManager.getConnection( "jdbc:mysql://localhost:3306/gyaansaagar" , "root" , "" );
            PreparedStatement ps=con.prepareStatement( "INSERT INTO users(name,email,password) VALUES(?,?,?)" );
            ps.setString(1, name); ps.setString(2, email); ps.setString(3, pass); int i=ps.executeUpdate(); if (i> 0)
            out.println("Registration Successful!");
            else out.println("Failed!");

            con.close();
            } catch (Exception e) {
            out.println(e);
            }
            }
            %>

    </body>

    </html>