<%@ page import="java.sql.*" %>
    <%@ page contentType="text/html;charset=UTF-8" language="java" %>
        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Database Books - GyaanSaagar</title>
            <link rel="icon" href="/Images/BookStore.png" type="image/x-icon">
            <link href="https://cdn.jsdelivr.net/npm/remixicon@4.7.0/fonts/remixicon.css" rel="stylesheet" />
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background-color: #f8f9fa;
                    color: #333;
                }

                .navbar {
                    background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
                    padding: 1rem 0;
                    box-shadow: 0 4px 20px rgba(0, 114, 255, 0.3);
                }

                .nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 2rem;
                }

                .logo {
                    display: flex;
                    gap: 10px;
                    align-items: center;
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: white;
                }

                .nav-links {
                    display: flex;
                    list-style: none;
                    gap: 2rem;
                }

                .nav-links a {
                    color: white;
                    text-decoration: none;
                    font-weight: 700;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    transition: all 0.3s;
                }

                .nav-links a:hover {
                    background: rgba(255, 255, 255, 0.15);
                }

                .container {
                    max-width: 1400px;
                    margin: 2rem auto;
                    padding: 0 2rem;
                }

                .page-header {
                    text-align: center;
                    margin-bottom: 2rem;
                }

                .page-header h1 {
                    color: #0072ff;
                    font-size: 2.5rem;
                    margin-bottom: 0.5rem;
                }

                .page-header p {
                    color: #666;
                    font-size: 1.1rem;
                }

                .table-container {
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.08);
                    overflow: hidden;
                    margin-bottom: 2rem;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                thead {
                    background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
                    color: white;
                }

                th {
                    padding: 1.2rem;
                    text-align: left;
                    font-weight: 700;
                    font-size: 0.95rem;
                    text-transform: uppercase;
                }

                td {
                    padding: 1rem;
                    border-bottom: 1px solid #e0e7ff;
                }

                tbody tr:hover {
                    background-color: #f0f7ff;
                }

                tbody tr:last-child td {
                    border-bottom: none;
                }

                .book-image {
                    width: 60px;
                    height: 80px;
                    object-fit: cover;
                    border-radius: 5px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }

                .price {
                    color: #0072ff;
                    font-weight: 700;
                    font-size: 1.1rem;
                }

                .isbn {
                    font-family: 'Courier New', monospace;
                    color: #666;
                    font-size: 0.9rem;
                }

                .error-message {
                    background: #ffe0e0;
                    color: #e02424;
                    padding: 1.5rem;
                    border-radius: 8px;
                    text-align: center;
                    margin: 2rem 0;
                }

                .success-message {
                    background: #e0ffe0;
                    color: #24a024;
                    padding: 1rem;
                    border-radius: 8px;
                    text-align: center;
                    margin-bottom: 1rem;
                }

                .back-button {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
                    color: white;
                    padding: 0.75rem 1.5rem;
                    border-radius: 8px;
                    text-decoration: none;
                    font-weight: 700;
                    transition: all 0.3s;
                    margin-bottom: 1rem;
                }

                .back-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(0, 114, 255, 0.4);
                }

                .footer {
                    background: #333;
                    color: white;
                    text-align: center;
                    padding: 1.5rem;
                    margin-top: 3rem;
                }

                @media (max-width: 768px) {
                    table {
                        font-size: 0.9rem;
                    }

                    th,
                    td {
                        padding: 0.8rem;
                    }

                    .page-header h1 {
                        font-size: 1.8rem;
                    }
                }
            </style>
        </head>

        <body>
            <!-- Navigation Bar -->
            <nav class="navbar">
                <div class="nav-container">
                    <div class="logo">
                        <img width="30" height="30" src="/Images/BookStore.png" alt="logo" />
                        GyaanSaagar
                    </div>
                    <ul class="nav-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="catalogue.html">Catalogue</a></li>
                        <li><a href="cart.html">Cart</a></li>
                        <li><a href="register.html">Login/Register</a></li>
                    </ul>
                </div>
            </nav>

            <div class="container">
                <a href="catalogue.html" class="back-button">
                    <i class="ri-arrow-left-line"></i> Back to Catalogue
                </a>

                <div class="page-header">
                    <h1><i class="ri-database-2-line"></i> Books from Database</h1>
                    <p>Real-time data retrieved from MySQL database</p>
                </div>

                <% Connection conn=null; Statement stmt=null; ResultSet rs=null; try { // Load MySQL JDBC Driver
                    Class.forName("com.mysql.cj.jdbc.Driver"); // Database connection String
                    url="jdbc:mysql://localhost:3306/gyaansaagar" ; String username="root" ; // Change if needed String
                    password="" ; // Change if needed conn=DriverManager.getConnection(url, username, password);
                    stmt=conn.createStatement(); // Query to get all books String
                    query="SELECT * FROM books ORDER BY id" ; rs=stmt.executeQuery(query); %>

                    <div class="success-message">
                        <i class="ri-checkbox-circle-line"></i> Successfully connected to database
                    </div>

                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Author</th>
                                    <th>ISBN</th>
                                    <th>Publisher</th>
                                    <th>Edition</th>
                                    <th>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                <% while (rs.next()) { int id=rs.getInt("id"); String title=rs.getString("title");
                                    String author=rs.getString("author"); String isbn=rs.getString("isbn"); String
                                    publisher=rs.getString("publisher"); String edition=rs.getString("edition"); double
                                    price=rs.getDouble("price"); String currency=rs.getString("currency"); String
                                    imageUrl=rs.getString("image_url"); %>
                                    <tr>
                                        <td><strong>#<%= id %></strong></td>
                                        <td>
                                            <% if (imageUrl !=null && !imageUrl.isEmpty()) { %>
                                                <img src="<%= imageUrl %>" alt="<%= title %>" class="book-image">
                                                <% } else { %>
                                                    <div
                                                        style="width:60px; height:80px; background:#e0e7ff; border-radius:5px;">
                                                    </div>
                                                    <% } %>
                                        </td>
                                        <td><strong>
                                                <%= title %>
                                            </strong></td>
                                        <td>
                                            <%= author %>
                                        </td>
                                        <td class="isbn">
                                            <%= isbn %>
                                        </td>
                                        <td>
                                            <%= publisher %>
                                        </td>
                                        <td>
                                            <%= edition %>
                                        </td>
                                        <td class="price">
                                            <%= currency %>
                                                <%= String.format("%.2f", price) %>
                                        </td>
                                    </tr>
                                    <% } %>
                            </tbody>
                        </table>
                    </div>

                    <% } catch (ClassNotFoundException e) { %>
                        <div class="error-message">
                            <i class="ri-error-warning-line"></i>
                            <strong>Driver Error:</strong> MySQL JDBC Driver not found. Please add
                            mysql-connector-java.jar to your project.
                            <br><small>
                                <%= e.getMessage() %>
                            </small>
                        </div>
                        <% } catch (SQLException e) { %>
                            <div class="error-message">
                                <i class="ri-error-warning-line"></i>
                                <strong>Database Error:</strong>
                                <%= e.getMessage() %>
                                    <br><small>Please check database connection settings and ensure the database
                                        exists.</small>
                            </div>
                            <% } finally { // Close resources try { if (rs !=null) rs.close(); if (stmt !=null)
                                stmt.close(); if (conn !=null) conn.close(); } catch (SQLException e) {
                                e.printStackTrace(); } } %>
            </div>

            <footer class="footer">
                <p>&copy; 2025 GyaanSaagar. All rights reserved.</p>
            </footer>
        </body>

        </html>