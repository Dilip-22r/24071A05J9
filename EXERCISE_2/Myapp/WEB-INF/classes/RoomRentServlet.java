import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
public class RoomRentServlet extends HttpServlet
{
public void doPost(HttpServletRequest req,HttpServletResponse res) throws IOException,ServletException
    {
        res.setContentType("text/html");
        PrintWriter out=res.getWriter();
        String name=req.getParameter("uname");
        int days=Integer.parseInt(req.getParameter("days"));
        int rentPerDay=1000;
        int total=days*rentPerDay;
        out.println("<html><body><center>");
        out.println("<h2>Room Rent Details</h2>");
        out.println("<table border='1' cellpadding='10'>");
        out.println("<tr><th>Name</th><td>"+name+"</td></tr>");
        out.println("<tr><th>Days Stayed</th><td>"+days+"</td></tr>");
        out.println("<tr><th>Rent Per Day</th><td>"+rentPerDay+"</td></tr>");
        out.println("<tr><th>Total Rent</th><td>"+total+"</td></tr>");
        out.println("</table>");
        out.println("</center></body></html>");
    }
}