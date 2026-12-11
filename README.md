# ===========DATABEAN CODE============
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/J2EE/EJB30/StatelessEjbClass.java to edit this template
 */
package Models;

import Enitiy.Busmaster;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.Collection;

/**
 *
 * @author Rahul
 */
@Stateless
public class DataBean {
    
    @PersistenceContext(unitName = "PersistenceUnit")
    EntityManager em;
    
    
    //find by form 
    public Collection<Busmaster> getBus(String source, String destination) {
        return em.createNativeQuery("select * from busmaster b join routes r join bus_route br on b.busid=br.busid and r.routeid=br.routeid where r.source=? and r.destination=?", Busmaster.class)
                .setParameter(1, source).setParameter(2, destination).getResultList();
    }
    
    //getall
    public Collection<Busmaster> getAllBus()
    {
        return em.createNativeQuery("select * from busmaster",Busmaster.class).getResultList();
    }


    // Add business logic below. (Right-click in editor and choose
    
}



# ================ BOOTRAP CODE APP =============
package busapplication.config;

import jakarta.annotation.security.DeclareRoles;
import jakarta.ws.rs.ApplicationPath;
import org.eclipse.microprofile.auth.LoginConfig;

@SuppressWarnings({"EmptyClass", "SuppressionAnnotation"})
@ApplicationPath("rest")

@LoginConfig(authMethod = "MP-JWT")
@DeclareRoles({"TRAVELLER", "USER"}) //sirf ye 2 isme likhna h ok
public class BootStrap extends jakarta.ws.rs.core.Application {
}


#==============CLIENT===========

#SERVICE FILE

@RegisterRestClient(configKey = "myclient")
public interface ExampleClient {

    @GET
    @Produces
    @RolesAllowed("TRAVELLER")
    @ClientHeaderParam(name = "authorization", value = "{generateToken}")
    public Collection<Busmaster> getBus(@QueryParam("source") String source, @QueryParam("destination") String destination);

    @GET
    @Path("/getall")
    @Produces
    @RolesAllowed("TRAVELLER")
    @ClientHeaderParam(name = "authorization", value = "{generateToken}")
    public Collection<Busmaster> getAllBus();

    default String generateToken() {
        Config config = ConfigProvider.getConfig();//likha ye itna method  1 line baki hha likh ok ho gaya
        String token = "Bearer " + config.getValue("jwt-string", String.class); 
        return token;
    }

}


# ===================SERVLET==============

/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package Servlets;

import Clients.ExampleClient;
import Enitiy.Busmaster;
import jakarta.inject.Inject;
import java.io.IOException;
import java.io.PrintWriter;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.util.Collection;
import org.eclipse.microprofile.rest.client.inject.RestClient;

/**
 *
 * @author Rahul
 */
@WebServlet(name = "MyServlets", urlPatterns = {"/MyServlets"})
public class MyServlets extends HttpServlet {

    @Inject
    @RestClient
    ExampleClient ex;
    
    /**
     * Processes requests for both HTTP <code>GET</code> and <code>POST</code>
     * methods.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            /* TODO output your page here. You may use following sample code. */
            out.println("<!DOCTYPE html>");
            out.println("<html>");
            out.println("<head>");
            out.println("<title>Servlet MyServlets</title>");
            out.println("</head>");
            out.println("<body>");
            Collection<Busmaster> bus =ex.getAllBus();
            out.println("<table>");
        out.println("<tr>");
        out.println("<th>Bus Name</th>");
        out.println("<th>Bus Type</th>");
        out.println("<th>Bus Registration No</th>");
        out.println("<th>Bus Capacity</th>");
        out.println("<th>Bus Arrival Time</th>");
        out.println("</tr>");
        
        for(Busmaster b:bus)
        {
             out.println("<tr>");
            out.println("<td>" + b.getBusname() + "</td>");
            out.println("<td>" + b.getBustype() + "</td>");
            out.println("<td>" + b.getRegistrationno()+ "</td>");
            out.println("<td>" + b.getCapacity() + "</td>");
            out.println("<td>" + b.getArrivaltime() + "</td>");

            out.println("</tr>");
            
        }
        out.println("</table>");
            out.println("<form method='post'>");
            out.println("<input type='text' name='source'>");
            out.println("<input type='text' name='destination'>");
            out.println("<input type='submit' value='submit' name='submit'>");
            out.println("</form>");
            out.println("</body>");
            out.println("</html>");
        }
    }

    // <editor-fold defaultstate="collapsed" desc="HttpServlet methods. Click on the + sign on the left to edit the code.">
    /**
     * Handles the HTTP <code>GET</code> method.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }

    /**
     * Handles the HTTP <code>POST</code> method.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        PrintWriter out = response.getWriter();
        response.setContentType("text/html;charset=UTF-8");
        String source = request.getParameter("source");
        String destination= request.getParameter("destination");
        Collection<Busmaster> bus = ex.getBus(source, destination);
        out.println("<table>");
        out.println("<tr>");
        out.println("<th>Bus Name</th>");
        out.println("<th>Bus Type</th>");
        out.println("<th>Bus Registration No</th>");
        out.println("<th>Bus Capacity</th>");
        out.println("<th>Bus Arrival Time</th>");
        out.println("</tr>");
        
        for(Busmaster b:bus)
        {
             out.println("tr>");
            out.println("<td>" + b.getBusname() + "</td>");
            out.println("<td>" + b.getBustype() + "</td>");
            out.println("<td>" + b.getRegistrationno()+ "</td>");
            out.println("<td>" + b.getCapacity() + "</td>");
            out.println("<td>" + b.getArrivaltime() + "</td>");

            out.println("</tr>");
            
        }
        out.println("</table>");
    }

    /**
     * Returns a short description of the servlet.
     *
     * @return a String containing servlet description
     */
    @Override
    public String getServletInfo() {
        return "Short description";
    }// </editor-fold>

}

