import java.util.ArrayList;

public class Magsanay_BasicListOp {
    public static void main(String[] args) {
    
        ArrayList<String> students = new ArrayList<>();
        students.add("John");
        students.add("Alice");
        students.add("Bob");
        students.add("Sara");
        students.add("Tom");

       
        System.out.println("ArrayList - Student Names:");
        for (String name : students) {
            System.out.println(name);
        }

       
        if (students.contains("Alice")) {
            System.out.println("Alice is in the list.");
        } else {
            System.out.println("Alice is not in the list.");
        }

     
        students.set(2, "Michael");

        
        students.remove(1);

     
        System.out.println("ArrayList - Updated Student Names:");
        for (String name : students) {
            System.out.println(name);
        }
    }
}
